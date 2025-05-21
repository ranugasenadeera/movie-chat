import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
  
      const endpoint = "https://models.inference.ai.azure.com"; // Verify this URL
      const model = "gpt-4.1"; // Verify this model name
  
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: model,
          messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: message },
          ],
          temperature: 1.0,
          top_p: 1.0,
        }),
      });
  
      console.log("Response Status:", response.status);
      console.log("Response Body:", await response.text());
  
      if (!response.ok) {
        throw new Error(`GitHub AI API error! Status: ${response.status}`);
      }
  
      const data = await response.json();
      res.json({ response: data.choices[0].message.content });
    } catch (error) {
      console.error("Error:", error);
      res.status(500).json({ error: "Failed to process your request" });
    }
  });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));