import express from "express";
import protect from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { registerUser, loginUser } from "../controllers/authController.js";
import { getUsers, getProfile, updateProfile, toggleFollow } from "../controllers/userController.js";
import { getFeed, createPost, deletePost, toggleLike, addComment } from "../controllers/postController.js";
import { getNotifications, markAllRead } from "../controllers/notificationController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.use(protect); // neeche ke sab routes ke liye login zaroori

router.get("/users", getUsers);
router.get("/users/:id", getProfile);
router.put("/users/me", upload, updateProfile);
router.put("/users/:id/follow", toggleFollow);

router.get("/posts", getFeed);
router.post("/posts", upload, createPost);
router.delete("/posts/:id", deletePost);
router.put("/posts/:id/like", toggleLike);
router.post("/posts/:id/comments", addComment);

router.get("/notifications", getNotifications);
router.put("/notifications/read", markAllRead);

export default router;
