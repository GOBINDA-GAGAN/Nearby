import express from "express";
import cors from "cors";

import dotenv from "dotenv";
dotenv.config();


import v1Routes from "./routes/v1/index.js";

const app = express();

// ✅ CORS config (production-ready)
app.use(
  cors({
    origin: "*", // ⚠️ change this in production
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// Middleware
app.use(express.json());

// Routes versioning
app.use("/api/v1", v1Routes);

// Server start
const PORT = process.env.PORT || 5000;
const HOST = "localhost";

app.listen(PORT, () => {
  const now = new Date().toLocaleString();
  console.log(`
🚀 ${process.env.APP_NAME} is up and running!

🌐 URL       : http://${HOST}:${PORT}
📦 Version   : v1
🕒 Time      : ${now}
🌍 Env       : ${process.env.NODE_ENV || "development"}
💻 Platform  : ${process.platform}

✨ Ready to accept requests...
`);
});