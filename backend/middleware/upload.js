import multer from "multer";
import { put } from "@vercel/blob";
import { mkdir, writeFile } from "node:fs/promises";

const types = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif" };

const multerUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 4 * 1024 * 1024 }, // Vercel request limit 4.5MB hai
    fileFilter: (req, file, cb) => cb(null, file.mimetype in types)
}).single("image");

// Vercel par Blob mein, local par "uploads" folder mein save
const save = async (req) => {
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9) + types[req.file.mimetype];
    if (process.env.VERCEL) {
        const blob = await put(name, req.file.buffer, { access: "public", contentType: req.file.mimetype });
        return blob.url;
    }
    await mkdir("uploads", { recursive: true });
    await writeFile(`uploads/${name}`, req.file.buffer);
    return `${req.protocol}://${req.get("host")}/uploads/${name}`;
};

export const upload = (req, res, next) => {
    multerUpload(req, res, async (error) => {
        if (error) return res.status(400).json({ message: "Upload failed (max 4MB)" });
        try {
            if (req.file) req.file.url = await save(req);
            next();
        } catch (e) {
            console.log(e.message);
            res.status(500).json({ message: "Image could not be saved" });
        }
    });
};

export const imageUrl = (req) => req.file.url;
