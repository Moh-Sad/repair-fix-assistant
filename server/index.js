import express from "express";
import cors from "cors";
import { agent } from "./agent.js";
import { config } from "./config.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");

  res.write(`data: Searching iFixit...\n\n`);

  const result = await agent.invoke({
    messages: [req.body.message],
  });

  res.write(`data: ${JSON.stringify(result.result)}\n\n`);
  res.end();
});

app.listen(config.PORT, () =>
  console.log(`Server running on ${config.PORT}`)
);
