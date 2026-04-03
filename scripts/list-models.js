const dotenv = require("dotenv");
const path = require("path");
const https = require("https");
const fs = require("fs");

// Load environment variables from .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
dotenv.config({ path: envPath });

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ GEMINI_API_KEY is not set.");
  process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https
  .get(url, (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      try {
        const json = JSON.parse(data);
        if (json.error) {
          console.error("❌ API Error:", JSON.stringify(json.error, null, 2));
        } else {
          console.log("✅ Available Gemini Models:");
          if (json.models) {
            const geminiModels = json.models.filter((m) =>
              m.name.toLowerCase().includes("gemini")
            );
            const output = geminiModels.map((m) => `- ${m.name}`).join("\n");
            fs.writeFileSync("gemini-models.txt", output, "utf8");
            console.log("Written to gemini-models.txt");
            if (geminiModels.length > 0) {
              geminiModels.forEach((m) => console.log(`- ${m.name}`));
            } else {
              console.log("No models containing 'gemini' found.");
            }
          } else {
            console.log("No models found in response:", json);
          }
        }
      } catch (e) {
        console.error("❌ Error parsing response:", e.message);
        console.log("Raw response:", data);
      }
    });
  })
  .on("error", (e) => {
    console.error("❌ Request error:", e.message);
  });
