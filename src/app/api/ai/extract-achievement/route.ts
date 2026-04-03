import { NextResponse } from "next/server";
import { analyzeImage } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { image, mimeType } = await req.json();

    if (!image || !mimeType) {
      return NextResponse.json(
        { error: "Image data and mimeType are required" },
        { status: 400 }
      );
    }

    const prompt = `
      Extract the following details from this achievement certificate/document/image:
      1. Title of the achievement (in Indonesian)
      2. Organizer/Issuer
      3. Date of achievement (YYYY-MM-DD format if possible)
      4. A brief description (1-2 sentences) in Indonesian (Bahasa Indonesia).

      Return the result as a valid JSON object with keys: "title", "organizer", "date", "description".
      Do not include any markdown formatting or code blocks, just the raw JSON string.
    `;

    const imagePart = {
      inlineData: {
        data: image,
        mimeType: mimeType,
      },
    };

    const result = await analyzeImage(prompt, [imagePart]);

    // Clean up response to ensure valid JSON
    const cleanedResult = result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const parsedResult = JSON.parse(cleanedResult);

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("Error in extract-achievement API:", error);
    return NextResponse.json(
      { error: "Failed to extract achievement details" },
      { status: 500 }
    );
  }
}
