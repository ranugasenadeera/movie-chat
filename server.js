import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  baseURL: "https://models.github.ai/inference",
  apiKey: process.env.GITHUB_TOKEN,
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const chatResponse = await openai.chat.completions.create({
      model: "openai/gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert Hollywood movie assistant. Provide accurate information about movies, actors, release years, plots, and trivia."
        },   
        { 
          role: "user", 
          content: message || "Hi" 
        }     
      ],
      temperature: 1.0,
      top_p: 1.0,
      max_tokens: 500,
    });

    res.json({ response: chatResponse.choices[0].message.content });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Failed to process your request" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
