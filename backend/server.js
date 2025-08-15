import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

// POST /chat → send message to Ollama
app.post("/chat", async (req, res) => {
  const { message } = req.body;
  try {
    const ollamaRes = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemma3",
        messages: [{ role: "user", content: message }],
        stream: false
      })
    });

    const data = await ollamaRes.json();
    const reply = data?.message?.content || data?.response || "";
    res.json({ reply });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Default port
let PORT = 3000;

// Try to start server on default port
const server = app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});

// If port is busy, switch to another port
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    PORT = 3001; // alternative port
    app.listen(PORT, () => {
      console.log(`⚠️ Port 3000 busy. Running on http://localhost:${PORT}`);
    });
  } else {
    console.error(err);
  }
});
