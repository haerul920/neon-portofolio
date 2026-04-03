const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables from .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
console.log("Loading .env from:", envPath);
const result = dotenv.config({ path: envPath });

if (result.error) {
  console.error("Error loading .env file:", result.error);
}

async function testGemini() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error("❌ GEMINI_API_KEY is not set in environment variables.");
    console.log("Environment variables loaded:", Object.keys(process.env));
    process.exit(1);
  }

  console.log("✅ GEMINI_API_KEY found.");

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    console.log("Listing available models...");
    // @ts-ignore
    const modelList = await genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    }).apiKey; // Hack to get access? No.
    // There is no direct listModels on genAI instance in the SDK usually, it's on the GoogleGenerativeAI class or similar?
    // Actually, it's not directly exposed in the simple usage.
    // Let's try 'gemini-pro' instead as a test.

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    console.log("Testing Gemini API connection with gemini-2.0-flash...");
    const prompt = "Hello, are you working?";
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log("✅ Gemini API connection successful!");
    console.log("Response:", text);
  } catch (error: any) {
    const fs = require("fs");
    const errorLog = {
      message: error.message,
      stack: error.stack,
      name: error.name,
      details: error,
    };
    fs.writeFileSync("error.json", JSON.stringify(errorLog, null, 2));
    console.error(
      "❌ Error connecting to Gemini API. See error.json for details."
    );
    process.exit(1);
  }
}

testGemini();
