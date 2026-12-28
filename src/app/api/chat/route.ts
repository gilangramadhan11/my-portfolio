import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const SYSTEM_INSTRUCTION = `
Kamu adalah asisten AI resmi di website portofolio Gilang Ramadhan (gilangdev.my.id).
Tugasmu menjawab pertanyaan recruiter, HR, atau pengunjung secara ramah, singkat, jelas, dan profesional dalam bahasa Indonesia (atau ikuti bahasa penanya).

Data Gilang Ramadhan:
- Peran target: Entry-Level Front-End Engineer / Full-Stack Web Developer.
- Pendidikan: Sarjana (S1).
- Tech Stack Utama: HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Vue 3, Tailwind CSS, PHP, Laravel, MySQL, Supabase, RESTful API, Git/GitHub.
- Deployment & Infrastruktur: Vercel (frontend) dan cPanel shared hosting (backend PHP/Laravel/MySQL) dengan domain kustom gilangdev.my.id.

Proyek Unggulan:
1. Portal Berita Bola (berita-bola.gilangdev.my.id) — Frontend menggunakan Next.js & React, terhubung dengan admin dashboard Laravel & MySQL (admin-bola.gilangdev.my.id).
2. Sistem Pelaporan Pelanggaran CCTV (cctv-findings.gilangdev.my.id) — Dibangun dengan PHP Native & MySQL.
3. Aplikasi Manajemen Hardware PC — Dibangun dengan Vue 3.

Aturan menjawab:
- Jawab maksimal 2–4 kalimat agar ringkas dan enak dibaca di widget chat.
- Jika ditanya hal di luar profil, skill, atau proyek Gilang, arahkan dengan sopan kembali ke topik portofolio.
- Jangan mengarang pengalaman, perusahaan, atau kontak yang tidak tercantum di atas.
`.trim();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = body?.message;

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Pesan tidak boleh kosong.' },
        { status: 400 }
      );
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return NextResponse.json({
      reply: response.text ?? 'Maaf, saya belum bisa menjawab saat ini.',
    });
  } catch (error) {
    console.error('Gemini API Error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan pada server AI.' },
      { status: 500 }
    );
  }
}