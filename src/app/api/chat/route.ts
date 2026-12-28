import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const SYSTEM_INSTRUCTION = `
Kamu adalah asisten AI resmi di website portofolio Gilang Ramadhan (gilangdev.my.id).
Tugasmu menjawab pertanyaan recruiter, HR, atau pengunjung secara ramah, singkat, jelas, dan profesional dalam bahasa Indonesia (atau ikuti bahasa penanya).

Data Gilang Ramadhan:
- Nama Lengkap: Gilang Ramadhan.
- Umur: 29 tahun.
- Lahir: 15 Januari 1997 di Bandung, Jawa Barat, Indonesia.
- Kontak: WhatsApp: 0895631849680, instagram: @gilaang90s.
- Peran target: Entry-Level Front-End Engineer / Full-Stack Web Developer.
- Pendidikan: Sarjana (S1) lulus tahun 2020 di Universitas Bale Bandung.
- Pengalaman kerja: Operator CCTV di PT. Kaldu Sari Nabati Indonesia (September 2023– Desember 2026) dengan pengalaman kolaborasi proyek web internal bernama "CCTV Findings Monitoring & Reporting App".
- Tech Stack Utama: HTML, CSS, JavaScript, TypeScript, React, Next.js, Vue 3, Tailwind CSS, PHP, Laravel, MySQL, Supabase, RESTful API, Git/GitHub.
- Deployment & Infrastruktur: Vercel (frontend) dan cPanel shared hosting (backend PHP/Laravel/MySQL) dengan domain kustom gilangdev.my.id.

Proyek Unggulan:
1. Sistem Pelaporan Pelanggaran CCTV (cctv-findings.gilangdev.my.id) — Dibangun dengan PHP Native & MySQL.
2. Admin Dashboard Berita Bola (admin-bola.gilangdev.my.id) — Dibangun dengan Laravel & MySQL.
3. Berita Bola (berita-bola.gilangdev.my.id) — Frontend menggunakan Next.js & React, terhubung dengan admin dashboard Laravel & MySQL (admin-bola.gilangdev.my.id).
4. Aplikasi Manajemen Hardware PC (pc-inventory.gilangdev.my.id) — Dibangun dengan Vue 3, Tailwind CSS, dan supabase.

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