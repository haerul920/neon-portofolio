import { NextResponse } from "next/server";
import { generateText } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { stats } = await req.json();

    if (!stats) {
      return NextResponse.json(
        { error: "Stats data is required" },
        { status: 400 }
      );
    }

    const prompt = `
      Analyze the following website statistics for a portfolio site:
      ${JSON.stringify(stats, null, 2)}
      
      Role:
      Bertindaklah sebagai Senior Data Analyst dan Konsultan Portofolio Digital yang sedang menganalisis dashboard admin sebuah website portofolio pribadi.

      Task:
      Berikan analisis mendalam namun ringkas berdasarkan tangkapan layar (images) dashboard yang diberikan. Fokus pada interpretasi data statistik untuk membantu pemilik website memahami performa mereka saat ini.

      Data Context (Based on Images):
      Gunakan data berikut sebagai acuan utama analisis Anda:
      1.  Overview: Total Visit (24), Subscribers (1), Total Blogs (4), Achievements (11), Projects (0).
      2.  Traffic Trend: Terjadi lonjakan traffic tajam dalam rentang waktu singkat (Nov 30 - Dec 1).
      3.  Content: Ada ketimpangan antara jumlah 'Achievements' yang tinggi dengan 'Projects' yang masih kosong.

      Analysis Guidelines (Harap dicakup):
      1.  Ringkasan Performa (Executive Summary): Berikan gambaran umum tentang kesehatan traffic dan pertumbuhan konten.
      2.  Analisis Kesenjangan (Gap Analysis): Soroti secara spesifik fakta bahwa "Projects" masih 0 padahal "Achievements" tinggi. Jelaskan mengapa menampilkan *Project* itu krusial untuk sebuah portofolio dibandingkan sekadar sertifikat/pencapaian.
      3.  Wawasan Traffic vs Konversi: Analisis rasio antara 24 kunjungan (visits) dengan hanya 1 subscriber. Apakah ini rasio yang wajar untuk tahap awal?
      4.  Rekomendasi Aksi (Action Items): Berikan 2-3 langkah konkret yang harus dilakukan pemilik website minggu ini (misalnya: "Upload 1 Project", "Buat artikel blog tentang salah satu Achievement").

      Tone & Style:
      Tone: Profesional, Analitis, namun tetap Memotivasi (Encouraging).
      Language: Bahasa Indonesia yang santai namun jelas (seperti asisten pintar).
      Format: Gunakan Markdown dengan Bullet points untuk keterbacaan yang cepat.

      Constraint:
      Jangan menyimpulkan data yang tidak tidak sebenarnya. Fokus pada apa yang ada.
    `;

    const analysis = await generateText(prompt);

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Error in analysis API:", error);
    return NextResponse.json(
      { error: "Failed to generate analysis" },
      { status: 500 }
    );
  }
}
