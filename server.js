
import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json({ limit: "10kb" }));
app.use(express.static("."));

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Pesan tidak valid"
      });
    }

    if (message.length > 10000) {
      return res.status(400).json({
        error: "Pesan terlalu panjang"
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (err) {
    console.error("OpenAI API error:", err.message);

    res.status(500).json({
      error: "Gagal memanggil OpenAI API"
    });
  }
});

app.listen(port, () => {
  console.log(`Server jalan di port ${port}`);
});
