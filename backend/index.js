import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// POST /generate route
app.post("/generate", async (req, res) => {
  const prompt = req.body.prompt;
  if (!prompt) return res.status(400).send({ error: "Prompt is required" });

  try {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3",
        prompt: prompt,
        stream: false
      })
    });

    const data = await response.json();

    res.send({ code: data.response });
  } catch (error) {
    console.error("Ollama API error:", error.message);
    res.status(500).send({ error: error.message });
  }
});

// Listen
app.listen(5000, () =>
  console.log("Backend running on http://localhost:5000")
);