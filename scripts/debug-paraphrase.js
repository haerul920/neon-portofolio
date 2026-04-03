const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");
require("dotenv").config({ path: ".env.local" });

async function testParaphrase() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    fs.writeFileSync("debug-output.txt", "❌ GEMINI_API_KEY is not set");
    return;
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const sampleText =
    "Semua orang memiliki perspektif yang berbeda-beda, apa yang kita lihat bisa saja berbeda dengan apa yang orang lain lihat. Masalahnya apa? Sebenarnya tidak begitu masalah, cuman banyak orang di luar sana yang tidak mengerti akan hal ini, mendengarkan perspektif orang lain itu bukan masalah malahan itu adalah hal yang baik, bisa menambah ilmu pengetahuan kita.\nkita bisa mengeksplorasi banyak hal lebih jau, kita bisa tahu banyak karakter orang di luar sana. Nah... masalahnya adalah saat kita menerima ribuan perkataan orang lain tanpa kita saring perkataan yang kita dapatkan, toh mereka hanya tahu nama kita bukan mengenal kita. Kita adalah orang yang paling tahu siapa sih sebenarnya kita?\nKita tidak boleh dikendalikan oleh orang lain, kita memiliki hak sepenuhnya untuk memanufer diri kita, mau ke mana kita melangkah, mau sampai mana kita melangkah dan sejauh apa.";

  const finalPrompt = `
          Role: Professional Editor.
          Task: Paraphrase the following text to be more professional, engaging, and clear.
          Language: Indonesian (Bahasa Indonesia).
          Context: This is for a blog post.
          Input Text: "${sampleText}"
          Output: Only the paraphrased text, nothing else.
        `;

  let output = "Testing Paraphrase with prompt:\n" + finalPrompt + "\n\n";

  try {
    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const text = response.text();
    output += "✅ Result:\n" + text;
  } catch (error) {
    output += "❌ Error:\n" + JSON.stringify(error, null, 2);
    if (error.response) {
      output += "\nResponse Error:\n" + JSON.stringify(error.response, null, 2);
    }
  }

  fs.writeFileSync("debug-output.txt", output);
  console.log("Done writing to debug-output.txt");
}

testParaphrase();
