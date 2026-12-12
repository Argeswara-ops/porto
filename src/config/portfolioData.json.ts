import { type PortfolioDataProps } from "./types/configDataTypes";

// Buyer-facing portfolio copy + values — the facts you're expected to make your own: identity,
// biography, the experience/stat numbers, the home intro, and the contact prompt. Presentational
// labels (SYS_SPECS captions, "Role:" / "Yrs:", scoreboard colours) stay in their components; this
// file holds only what a buyer edits. The voice is first-person singular throughout (one developer's
// portfolio) — keep it consistent if you rewrite.
const portfolioData = {
  profile: {
    tagline: "Developer · YouTuber",
    heading: "Argeswara Pradana Karamullah",
    role: "Frontend, Mobile Dev & YouTuber",
    years: "02+",
    bio: [
      "Halo, saya Argeswara Pradana Karamullah — mahasiswa Teknik Informatika Politeknik Negeri Jember PSDKU 4 Sidoarjo (2024–2028) yang berfokus pada pengembangan Frontend Web, Mobile App (Flutter), dan Fullstack Web, sekaligus seorang YouTuber & Content Creator di channel ARGES YT (@ArgesYt), TikTok (@gustavogaming2), dan Instagram (@argeswara_).",
      "Di bidang rekayasa perangkat lunak, saya berpengalaman membangun produk nyata seperti aplikasi mobile Oryza Smart (oryza.id) di PT. Inovasi Utama Nusantara, platform frontend Kataloque (kataloque.com) di Piramida Teknologi Informasi, portal web INHAFI, hingga sistem web fullstack Auto Prima Sukses. Dua karya saya — Oryza Smart dan Aplikasi SISKA — telah tercatat resmi memiliki Hak Kekayaan Intelektual (HKI) di DJKI Kementerian Hukum RI.",
    ],
    shortBio:
      "Frontend, Mobile (Flutter), Fullstack Web Developer dari Politeknik Negeri Jember PSDKU 4 Sidoarjo, sekaligus YouTuber di channel ARGES YT (@ArgesYt), TikTok (@gustavogaming2), dan Instagram (@argeswara_). Pemegang 2 sertifikat HKI resmi DJKI.",
    meta: {
      location: "Sidoarjo, Jawa Timur, Indonesia",
      role: "Web & Mobile Dev · YouTuber",
      favorite: "Polije PSDKU 4 Sidoarjo · ARGES YT",
    },
    skills: [
      { label: "Frontend Web", pct: 95 },
      { label: "Mobile (Flutter)", pct: 88 },
      { label: "Fullstack Web", pct: 85 },
    ],
  },

  stats: {
    home: ["Role: Web & Mobile", "HKI: 2 Registered", "Based in Sidoarjo"],
    profile: ["Polije PSDKU 4 Sidoarjo", "HKI: 02 DJKI", "Projects: 05+ Live", "Status: Open"],
  },

  home: {
    tagline: "Argeswara Pradana Karamullah · @ArgesYt",
    heading: "Web & Mobile Dev · Content Creator",
    intro:
      "Saya membangun antarmuka web modern, aplikasi mobile Flutter, dan sistem fullstack — dari Oryza Smart (oryza.id), Kataloque (kataloque.com), SISKA, hingga Auto Prima Sukses — sekaligus aktif berbagi konten gaming & kreatif di YouTube ARGES YT, TikTok, dan Instagram.",
  },

  contact: {
    prompt:
      "Punya ide produk digital, aplikasi mobile, atau website bisnis? Mari berkolaborasi dan wujudkan solusi yang tepat.",
  },

  experience: [
    {
      role: "Mobile Developer",
      company: "PT. Inovasi Utama Nusantara (INTARA)",
      type: "Magang · Hybrid",
      period: "Agt 2026 – Saat ini",
      location: "Kota Malang, Jawa Timur",
      product: { label: "oryza.id", url: "https://oryza.id" },
      summary:
        "Mengembangkan aplikasi mobile Oryza Smart menggunakan Flutter & Dart yang terintegrasi dengan ekosistem platform web oryza.id. Karya ini tercatat resmi pada HKI Program Komputer (No. 001620511).",
      skills: ["Flutter", "Dart", "REST API", "Mobile UI"],
    },
    {
      role: "Fullstack Web Developer",
      company: "PT Auto Prima Sukses",
      type: "Proyek Web · Fullstack",
      period: "2026",
      location: "Jawa Timur · Remote",
      product: { label: "autoprimasukses.com", url: "https://www.autoprimasukses.com/" },
      summary:
        "Merancang dan membangun website resmi PT Auto Prima Sukses (distributor resmi cat & pelapis otomotif Huber di Jawa Timur) secara end-to-end dari antarmuka frontend hingga backend dan manajemen katalog produk.",
      skills: ["Fullstack Web", "Frontend", "Backend", "Database"],
    },
    {
      role: "Frontend Web Developer",
      company: "Piramida Teknologi Informasi",
      type: "Magang · Remote",
      period: "Feb 2026 – Jun 2026",
      location: "Surabaya, Jawa Timur",
      product: { label: "kataloque.com", url: "https://kataloque.com" },
      summary:
        "Bertanggung jawab atas pengembangan antarmuka frontend platform katalog web kataloque.com dengan fokus pada kecepatan muat, tampilan responsif, dan pengalaman pengguna yang rapi.",
      skills: ["Frontend Web", "TypeScript", "Tailwind CSS", "UI/UX"],
    },
    {
      role: "Frontend Web Developer",
      company: "Institut Agama Islam Hasan Jufri (INHAFI)",
      type: "Magang · Remote",
      period: "Sep 2025 – Des 2025",
      location: "Gresik, Jawa Timur",
      summary:
        "Mengembangkan tampilan frontend web untuk mendukung sistem informasi dan portal akademik di lingkungan Institut Agama Islam Hasan Jufri secara kolaboratif jarak jauh.",
      skills: ["HTML/CSS", "JavaScript", "PHP", "Responsive Web"],
    },
  ],

  education: [
    {
      institution: "Politeknik Negeri Jember — PSDKU 4 Sidoarjo",
      major: "Informatics Engineering (Teknik Informatika)",
      period: "2024 – 2028",
      location: "Sidoarjo, Jawa Timur, Indonesia",
    },
  ],

  hki: [
    {
      title: "ORYZA SMART",
      type: "Program Komputer",
      applicationNo: "EC002026230993",
      registrationNo: "001620511",
      date: "14 November 2026",
      holder: "Politeknik Negeri Jember",
      certificateUrl: "https://drive.google.com/file/d/1gPTp5LaarU7UOtJTbTCg8rex4rx1C11w/view",
      summary:
        "Surat Pencatatan Ciptaan DJKI Kementerian Hukum RI untuk perangkat lunak Oryza Smart (terintegrasi dengan oryza.id), berlaku 50 tahun.",
    },
    {
      title: "SISKA : Sistem Informasi Absensi dan Kartu Izin Siswa",
      type: "Kompilasi Ciptaan / Data",
      applicationNo: "EC002025188545",
      registrationNo: "001028805",
      date: "21 November 2025",
      holder: "Sentra KI Politeknik Negeri Jember",
      certificateUrl: "https://drive.google.com/file/d/1WyybzHkF-Zn1XW8fdgI5UACrCO6qHbVp/view",
      summary:
        "Surat Pencatatan Ciptaan DJKI Kementerian Hukum RI untuk aplikasi SISKA (Sistem Informasi Absensi dan Kartu Izin Siswa), berlaku 50 tahun.",
    },
  ],
} satisfies PortfolioDataProps;

export default portfolioData;
