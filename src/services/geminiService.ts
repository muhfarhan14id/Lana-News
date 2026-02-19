import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeTopic(topic: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Berikan analisis mendalam dan kritis mengenai topik berita berikut dalam konteks Indonesia tahun 2026: "${topic}". 
      Gunakan gaya bahasa jurnalistik yang tajam, profesional, dan objektif. 
      Berikan 3 poin utama analisis dan satu kesimpulan masa depan. 
      Format dalam Markdown.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Gagal melakukan analisis AI.");
  }
}

export async function getLiveNews() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Berikan 3 berita terkini yang paling penting di Indonesia hari ini (Februari 2026). Sertakan judul, ringkasan singkat, dan kategori. Format dalam JSON array of objects dengan properti: title, summary, category.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Live News Error:", error);
    return [];
  }
}
