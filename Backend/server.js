import "dotenv/config";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "YahiyaAI backend is running"
    });
});

app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`YahiyaAI backend running at http://localhost:${PORT}`);
});