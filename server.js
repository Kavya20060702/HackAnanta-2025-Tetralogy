const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const GEMINI_API_KEY = "AIzaSyBpcxhvCPku4kD6tIcyKZMtu4LDudubqww";

app.post("/chat", async (req, res) => {
  const userText = req.body.message;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userText }] }]
        })
      }
    );

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I’m here with you. Tell me more.";

    res.json({ reply });
  } catch (err) {
    res.json({ reply: "I’m listening. You’re safe here." });
  }
});

app.listen(3000, () => {
  console.log("✅ SafeHaven API running at http://localhost:3000");
});
