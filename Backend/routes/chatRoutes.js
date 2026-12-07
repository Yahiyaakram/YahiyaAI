import express from "express";
import { generateAIResponse } from "../Services/ollamaServices.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { messages } = req.body;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Messages are required."
            });
        }

        const validMessages = messages.every(
            (message) =>
                ["user", "assistant"].includes(message.role) &&
                typeof message.content === "string" &&
                message.content.trim().length > 0
        );

        if (!validMessages) {
            return res.status(400).json({
                success: false,
                message: "Invalid message format."
            });
        }

        const limitedMessages = messages.slice(-6).map(message => ({
            role: message.role,
            content: message.content.slice(0, 4000)
        }));

        const reply = await generateAIResponse(limitedMessages);

        res.json({
            success: true,
            reply,
            model: process.env.OLLAMA_MODEL
        });

    } catch (error) {
        console.error("Chat Route Error:", error.message);

        res.status(500).json({
            success: false,
            message: "AI response failed. Check whether Ollama is running."
        });
    }
});

export default router;