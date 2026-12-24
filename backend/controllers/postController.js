import { imageUrl } from "../middleware/upload.js";
import Post from "../models/Post.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

// Apni post par khud like/comment karein to notification nahi banti
const notify = async (receiver, sender, type) => {
    if (receiver.toString() !== sender) {
        await Notification.create({ receiver, sender, type });
    }
};

// Feed: meri aur jinhein main follow karta hoon unki posts
const getFeed = async (req, res) => {
    try {
        const me = await User.findById(req.userId);
        const posts = await Post.find({ user: { $in: [...me.following, me._id] } })
            .sort({ createdAt: -1 })
            .limit(50)
            .populate("user comments.user", "username profilePicture");
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: "Could not load feed" });
    }
};

const createPost = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text?.trim()) return res.status(400).json({ message: "Write something first" });

        const image = req.file ? imageUrl(req) : "";
        await Post.create({ user: req.userId, text, image });
        res.status(201).json({ message: "Post created" });
    } catch (error) {
        res.status(500).json({ message: "Post failed" });
    }
};

const deletePost = async (req, res) => {
    try {
        const post = await Post.findOneAndDelete({ _id: req.params.id, user: req.userId });
        if (!post) return res.status(404).json({ message: "Post not found" });
        res.json({ message: "Post deleted" });
    } catch (error) {
        res.status(500).json({ message: "Delete failed" });
    }
};

const toggleLike = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Post not found" });

        const liked = post.likes.some((u) => u.toString() === req.userId);
        if (liked) {
            post.likes.pull(req.userId);
        } else {
            post.likes.push(req.userId);
            await notify(post.user, req.userId, "like");
        }
        await post.save();
        res.json({ liked: !liked });
    } catch (error) {
        res.status(500).json({ message: "Like failed" });
    }
};

const addComment = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text?.trim()) return res.status(400).json({ message: "Comment is empty" });

        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Post not found" });

        post.comments.push({ user: req.userId, text });
        await post.save();
        await notify(post.user, req.userId, "comment");
        res.status(201).json({ message: "Comment added" });
    } catch (error) {
        res.status(500).json({ message: "Comment failed" });
    }
};

export { getFeed, createPost, deletePost, toggleLike, addComment };
