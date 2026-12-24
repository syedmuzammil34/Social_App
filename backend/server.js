import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import router from "./routes/index.js";

import dns from "dns"
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.set("trust proxy", 1);
app.use("/uploads", express.static("uploads")); // sirf local ke liye

// Vercel par connection ko dobara use karte hain
let connection;
const connectDB = () => {
    connection ??= mongoose.connect(process.env.MONGO_URI).catch((error) => {
        connection = undefined;
        throw error;
    });
    return connection;
};

app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Database connection failed" });
    }
}, router);

if (!process.env.VERCEL) {
    app.listen(process.env.PORT || 5000, () => console.log("Server running"));
}

export default app;
