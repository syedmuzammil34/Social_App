import { imageUrl } from "../middleware/upload.js";
import User from "../models/User.js";
import Post from "../models/Post.js";
import Notification from "../models/Notification.js";

const getUsers = async (req, res) => {
    try {
        const users = await User.find({ _id: { $ne: req.userId } }).select("username bio profilePicture followers");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Could not load users" });
    }
};

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password -email");
        if (!user) return res.status(404).json({ message: "User not found" });

        const posts = await Post.find({ user: user._id })
            .sort({ createdAt: -1 })
            .populate("user comments.user", "username profilePicture");

        res.json({ user, posts });
    } catch (error) {
        res.status(500).json({ message: "Could not load profile" });
    }
};

const updateProfile = async (req, res) => {
    try {
        const { username, bio } = req.body;
        const updates = { username, bio };
        if (req.file) updates.profilePicture = imageUrl(req);

        await User.findByIdAndUpdate(req.userId, updates, { runValidators: true });
        res.json({ message: "Profile updated" });
    } catch (error) {
        res.status(500).json({ message: "Update failed" });
    }
};

const toggleFollow = async (req, res) => {
    try {
        const { id } = req.params;
        if (id === req.userId) return res.status(400).json({ message: "You cannot follow yourself" });

        const target = await User.findById(id);
        if (!target) return res.status(404).json({ message: "User not found" });

        const isFollowing = target.followers.some((f) => f.toString() === req.userId);
        const action = isFollowing ? "$pull" : "$addToSet";

        await User.findByIdAndUpdate(id, { [action]: { followers: req.userId } });
        await User.findByIdAndUpdate(req.userId, { [action]: { following: id } });

        if (!isFollowing) {
            await Notification.create({ receiver: id, sender: req.userId, type: "follow" });
        }
        res.json({ following: !isFollowing });
    } catch (error) {
        res.status(500).json({ message: "Follow failed" });
    }
};

export { getUsers, getProfile, updateProfile, toggleFollow };
