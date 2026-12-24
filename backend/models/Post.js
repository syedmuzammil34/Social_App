import mongoose from "mongoose";

const userId = { type: mongoose.Schema.Types.ObjectId, ref: "User" };

const postSchema = new mongoose.Schema({
    user: userId,
    text: { type: String, required: true, maxlength: 500 },
    image: { type: String, default: "" },
    likes: [userId],
    comments: [{ user: userId, text: String }]
}, { timestamps: true });

export default mongoose.model("Post", postSchema);
