import express from "express";


const router = express.Router();

// Route: GET /api/v1/
router.get("/health-check", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "API is running 🚀",
        appName: "NearBy",
        version: "v1",
        time: new Date().toISOString(),
        ip: req.ip,
    });
});

export default router;