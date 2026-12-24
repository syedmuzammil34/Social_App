import Notification from "../models/Notification.js";

const getNotifications = async (req, res) => {
    try {
        const list = await Notification.find({ receiver: req.userId })
            .sort({ createdAt: -1 })
            .limit(30)
            .populate("sender", "username");
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: "Could not load notifications" });
    }
};

const markAllRead = async (req, res) => {
    try {
        await Notification.updateMany({ receiver: req.userId }, { read: true });
        res.json({ message: "Done" });
    } catch (error) {
        res.status(500).json({ message: "Could not update" });
    }
};

export { getNotifications, markAllRead };
