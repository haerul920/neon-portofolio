import { NextResponse } from "next/server";
import { generateText } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { prompt, type, context } = await req.json();

    if (!prompt && !context) {
      return NextResponse.json(
        { error: "Prompt or context is required" },
        { status: 400 }
      );
    }

    let finalPrompt = "";

    switch (type) {
      case "paraphrase":
        finalPrompt = `
          Role: Professional Editor.
          Task: Paraphrase the following text to be more professional, engaging, and clear.
          Language: Indonesian (Bahasa Indonesia).
          Context: This is for a blog post.
          Input Text:
          """
          ${prompt}
          """
          Output: Only the paraphrased text, nothing else.
        `;
        break;
      case "typo":
        finalPrompt = `
          Role: Proofreader.
          Task: Check the following text for typos and grammatical errors in both Indonesian and English.
          Input Text:
          """
          ${prompt}
          """
          Output Format:
          If there are errors, provide the corrected version of the text directly.
          If there are NO errors, return exactly: "No errors found".
          Do not provide explanations, just the corrected text.
        `;
        break;
      case "description":
        finalPrompt = `
          Role: Technical Writer.
          Task: Generate a compelling project description based on the provided context.
          Language: Indonesian (Bahasa Indonesia).
          Context:
          """
          ${context}
          """
          Constraints: Keep it concise (under 150 words) and professional.
          Output: Only the description text.
        `;
        break;
      case "recommend":
        finalPrompt = `Recommend 5 keywords or phrases related to the following text that would improve SEO or engagement:\n\n"${prompt}"`;
        break;
      default:
        finalPrompt = prompt;
    }

    const result = await generateText(finalPrompt);

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Error in generate-text API:", error);
    return NextResponse.json(
      { error: "Failed to generate text" },
      { status: 500 }
    );
  }
}
