import mongoose from "mongoose";

const userId = { type: mongoose.Schema.Types.ObjectId, ref: "User" };

const notificationSchema = new mongoose.Schema({
    receiver: userId,
    sender: userId,
    type: { type: String, enum: ["like", "comment", "follow"] },
    read: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Notification", notificationSchema);
