import portfolioData from "@config/portfolioData.json";
import siteData from "@config/siteData.json";
import profileAvatar from "@images/profile-avatar.jpg";
import autoPrimaImg from "@images/projects/auto-prima-sukses.jpg";
import inhafiImg from "@images/projects/inhafi-web.jpg";
import kataloqueImg from "@images/projects/kataloque.jpg";
import oryzaImg from "@images/projects/oryza-smart.jpg";
import siskaImg from "@images/projects/siska-app.jpg";

import type { CmsContent } from "./types";

export const DEFAULT_CMS_CONTENT: CmsContent = {
  site: {
    name: siteData.name,
    title: siteData.title,
    description: siteData.description,
    authorName: siteData.author.name,
    email: siteData.author.email,
    phone: siteData.author.phone ?? "087851697466",
    whatsapp:
      siteData.author.whatsapp ??
      "https://wa.me/6287851697466?text=Halo%20Argeswara%2C%20saya%20ingin%20berdiskusi%20atau%20berkolaborasi!",
    socials: {
      github: "https://github.com/Argeswara-ops",
      linkedin: "https://www.linkedin.com/in/argeswaraa",
      youtube: "https://www.youtube.com/@ArgesYt",
      tiktok: "https://www.tiktok.com/@gustavogaming2",
      instagram: "https://www.instagram.com/argeswara_",
    },
  },
  profile: {
    avatarUrl: profileAvatar.src,
    tagline: portfolioData.profile.tagline,
    heading: portfolioData.profile.heading,
    role: portfolioData.profile.role,
    years: portfolioData.profile.years,
    bio: [...portfolioData.profile.bio],
    shortBio: portfolioData.profile.shortBio,
    location: portfolioData.profile.meta.location,
    highlight: portfolioData.profile.meta.favorite,
    skills: portfolioData.profile.skills.map((s) => ({ ...s })),
    statsHome: [...portfolioData.stats.home],
    statsProfile: [...portfolioData.stats.profile],
  },
  home: {
    heading: portfolioData.home.heading,
    intro: portfolioData.home.intro,
    portraitCaption: "Polije PSDKU 4 Sidoarjo · 2 HKI DJKI · @ArgesYt",
    contactPrompt: portfolioData.contact.prompt,
  },
  techStack: [
    { label: "Flutter", icon: "flash" },
    { label: "Dart", icon: "code" },
    { label: "TypeScript", icon: "type" },
    { label: "React", icon: "component" },
    { label: "Astro", icon: "meteor" },
    { label: "Tailwind CSS", icon: "globe" },
    { label: "Laravel", icon: "server" },
    { label: "PHP & MySQL", icon: "package" },
    { label: "Git", icon: "git-branch" },
  ],
  projects: [
    {
      slug: "oryza-smart",
      title: "Oryza Smart — Aplikasi Mobile & Ekosistem oryza.id",
      cardTitle: "Oryza Smart (oryza.id)",
      description:
        "Aplikasi mobile Flutter untuk ekosistem Oryza Smart di PT. Inovasi Utama Nusantara (INTARA), tercatat resmi pada HKI Program Komputer DJKI.",
      tagline:
        "Pengembangan aplikasi mobile Oryza Smart yang terhubung dengan platform web oryza.id — memadukan antarmuka mobile yang responsif, integrasi API real-time, dan sertifikasi HKI resmi.",
      status: "in-progress",
      moduleId: "#01_ORYZA",
      order: 1,
      thumbnailUrl: oryzaImg.src,
      thumbnailAlt: "Mockup aplikasi mobile Oryza Smart di atas meja kayu hangat",
      tech: ["Flutter", "Dart", "REST API", "HKI DJKI"],
      specs: [
        { label: "Peran", value: "Mobile Developer" },
        { label: "Instansi", value: "PT. Inovasi Utama Nusantara" },
        { label: "Platform", value: "Android / Flutter" },
        { label: "Web Portal", value: "oryza.id" },
        { label: "No. HKI", value: "001620511 (EC002026230993)" },
      ],
      features: [
        {
          lead: "Aplikasi Mobile Lintas Perangkat",
          text: "Dibangun dengan Flutter dan Dart untuk memastikan performa mulus serta tampilan antarmuka yang konsisten di berbagai ukuran layar.",
        },
        {
          lead: "Integrasi Ekosistem oryza.id",
          text: "Sinkronisasi data secara terstruktur dengan layanan backend dan portal web oryza.id melalui REST API.",
        },
        {
          lead: "Tercatat Resmi HKI DJKI",
          text: "Terdaftar sebagai Program Komputer pada Kementerian Hukum RI dengan Nomor Pencatatan 001620511 (14 November 2026).",
        },
      ],
      archCaption: "[Flutter Mobile Client ↔ oryza.id API]",
      challenge: {
        title: "Tantangan: Sinkronisasi Data & UX Lapangan",
        body: "Menjaga responsivitas aplikasi mobile ketika pengguna mengakses data secara dinamis dengan kondisi jaringan yang bervariasi.",
      },
      solution: {
        title: "Solusi: State Management & API Terstruktur",
        body: "Menerapkan pemisahan lapisan UI dan service API yang bersih di Flutter, lengkap dengan loading state, error handling, dan caching ringan.",
      },
      liveUrl: "https://oryza.id",
      hkiUrl: "https://drive.google.com/file/d/1gPTp5LaarU7UOtJTbTCg8rex4rx1C11w/view",
      overview:
        "Oryza Smart adalah proyek aplikasi mobile yang saya kembangkan saat menjalani magang sebagai Mobile Developer di PT. Inovasi Utama Nusantara (INTARA), Kota Malang, yang terhubung langsung dengan platform web oryza.id.\n\nSelain fokus pada pengalaman pengguna mobile berbasis Flutter dan Dart, kolaborasi tim pada proyek ini juga menghasilkan pencatatan resmi Surat Pencatatan Ciptaan (HKI) jenis Program Komputer dari DJKI Kementerian Hukum Republik Indonesia dengan nomor permohonan EC002026230993 dan nomor pencatatan 001620511.",
    },
    {
      slug: "kataloque",
      title: "Kataloque — Platform Katalog Web Modern",
      cardTitle: "Kataloque (kataloque.com)",
      description:
        "Pengembangan antarmuka frontend web untuk kataloque.com selama magang di Piramida Teknologi Informasi, Surabaya.",
      tagline:
        "Membangun antarmuka katalog web yang cepat, responsif, dan terstruktur agar pengguna dapat menjelajahi produk dan informasi dengan nyaman di desktop maupun mobile.",
      status: "complete",
      moduleId: "#02_KATALOG",
      order: 2,
      thumbnailUrl: kataloqueImg.src,
      thumbnailAlt: "Mockup laptop menampilkan platform katalog web Kataloque",
      tech: ["Frontend Web", "TypeScript", "Tailwind CSS", "Responsive UI"],
      specs: [
        { label: "Peran", value: "Frontend Web Developer" },
        { label: "Instansi", value: "Piramida Teknologi Informasi" },
        { label: "Periode", value: "Feb 2026 – Jun 2026" },
        { label: "Website", value: "kataloque.com" },
      ],
      features: [
        {
          lead: "Komponen UI Modular",
          text: "Menyusun komponen antarmuka yang dapat digunakan ulang agar tampilan halaman katalog tetap konsisten dan mudah dikembangkan.",
        },
        {
          lead: "Desain Responsif Mobile-First",
          text: "Optimalisasi tata letak untuk layar smartphone, tablet, hingga desktop agar navigasi katalog tetap cepat dan nyaman.",
        },
        {
          lead: "Integrasi Data Dinamis",
          text: "Menghubungkan lapisan tampilan frontend dengan endpoint backend tim sehingga pembaruan data katalog berjalan mulus.",
        },
      ],
      archCaption: "[Modular Frontend UI → kataloque.com]",
      challenge: {
        title: "Tantangan: Kerapian Tata Letak Katalog",
        body: "Menampilkan banyak kartu item, filter, dan detail produk tanpa membuat antarmuka terasa penuh atau lambat di perangkat mobile.",
      },
      solution: {
        title: "Solusi: Sistem Grid & Hirarki Visual Jelas",
        body: "Menerapkan sistem grid responsif, tipografi terukur, serta lazy-loading aset agar halaman tetap ringan dan mudah dipindai.",
      },
      liveUrl: "https://kataloque.com",
      overview:
        "Kataloque (kataloque.com) adalah platform web yang saya kerjakan saat menjalani magang jarak jauh sebagai Frontend Web Developer di Piramida Teknologi Informasi (Surabaya, Feb 2026 – Jun 2026).\n\nPada proyek ini saya berfokus pada implementasi antarmuka pengguna (frontend), menerjemahkan kebutuhan desain menjadi komponen web yang rapi, responsif, dan terintegrasi baik dengan layanan backend tim.",
    },
    {
      slug: "siska-app",
      title: "SISKA — Sistem Informasi Absensi & Kartu Izin Siswa",
      cardTitle: "Aplikasi SISKA (HKI Terdaftar)",
      description:
        "Aplikasi Sistem Informasi Absensi dan Kartu Izin Siswa yang telah memperoleh sertifikat Hak Kekayaan Intelektual (HKI) resmi DJKI.",
      tagline:
        "Mendigitalisasi pencatatan kehadiran dan pengelolaan kartu izin siswa dalam satu aplikasi yang praktis, terdokumentasi, dan terdaftar resmi di DJKI Kementerian Hukum RI.",
      status: "complete",
      moduleId: "#03_SISKA",
      order: 3,
      thumbnailUrl: siskaImg.src,
      thumbnailAlt: "Mockup tablet dan smartphone menampilkan aplikasi absensi SISKA",
      tech: ["Mobile App", "Sistem Informasi", "Absensi Digital", "HKI DJKI"],
      specs: [
        { label: "Peran", value: "Application Developer" },
        { label: "Instansi", value: "Polije PSDKU 4 Sidoarjo" },
        { label: "Tgl HKI", value: "21 November 2025" },
        { label: "No. HKI", value: "001028805 (EC002025188545)" },
      ],
      features: [
        {
          lead: "Pencatatan Absensi Terintegrasi",
          text: "Mempermudah rekapitulasi kehadiran siswa secara digital sehingga mengurangi pencatatan manual berbasis kertas.",
        },
        {
          lead: "Pengelolaan Kartu Izin Siswa",
          text: "Alur pengajuan, verifikasi, dan riwayat izin siswa tercatat rapi dan mudah ditelusuri oleh pihak sekolah.",
        },
        {
          lead: "Sertifikat HKI Resmi DJKI",
          text: "Tercatat pada Kementerian Hukum RI dengan Nomor Pencatatan 001028805 di bawah pemegang hak cipta Sentra KI Politeknik Negeri Jember.",
        },
      ],
      archCaption: "[SISKA App → Absensi & Kartu Izin]",
      challenge: {
        title: "Tantangan: Proses Izin & Absensi Manual",
        body: "Pencatatan izin dan kehadiran secara manual rentan tercecer, lambat direkap, dan menyulitkan pemantauan riwayat siswa.",
      },
      solution: {
        title: "Solusi: Digitalisasi Alur di Aplikasi SISKA",
        body: "Membangun aplikasi SISKA dengan alur input yang ringkas dan pencatatan data terpusat agar proses izin dan absensi jauh lebih cepat dan transparan.",
      },
      hkiUrl: "https://drive.google.com/file/d/1WyybzHkF-Zn1XW8fdgI5UACrCO6qHbVp/view",
      overview:
        "SISKA (Sistem Informasi Absensi dan Kartu Izin Siswa) adalah aplikasi yang saya kembangkan bersama tim untuk membantu digitalisasi proses pencatatan absensi serta penerbitan kartu izin siswa.\n\nKarya ini telah memperoleh pengakuan hukum berupa Surat Pencatatan Ciptaan (HKI) dari DJKI Kementerian Hukum Republik Indonesia pada 21 November 2025 dengan nomor permohonan EC002025188545 dan nomor pencatatan 001028805.",
    },
    {
      slug: "auto-prima-sukses",
      title: "PT Auto Prima Sukses — Website Distributor Cat Otomotif Huber",
      cardTitle: "Auto Prima Sukses (autoprimasukses.com)",
      description:
        "Website resmi PT Auto Prima Sukses, distributor resmi cat & pelapis otomotif Huber di Jawa Timur — dibangun secara end-to-end sebagai Fullstack Web Developer.",
      tagline:
        "Membangun website bisnis & katalog produk untuk PT Auto Prima Sukses yang melayani bengkel body repair, toko cat, dan dealer di Jawa Timur — dari frontend responsif hingga backend dan database.",
      status: "complete",
      moduleId: "#04_APS",
      order: 4,
      thumbnailUrl: autoPrimaImg.src,
      thumbnailAlt: "Visual studio cat dan pelapis otomotif premium untuk PT Auto Prima Sukses",
      tech: ["Fullstack Web", "Frontend", "Backend", "Database"],
      specs: [
        { label: "Peran", value: "Fullstack Web Developer" },
        { label: "Klien", value: "PT Auto Prima Sukses" },
        { label: "Industri", value: "Distribusi Cat Otomotif" },
        { label: "Website", value: "autoprimasukses.com" },
      ],
      features: [
        {
          lead: "Pengembangan Fullstack End-to-End",
          text: "Menangani seluruh siklus pengembangan web mulai dari struktur database, logika backend, hingga tampilan antarmuka pengguna.",
        },
        {
          lead: "Katalog Produk & Profil Distributor Resmi",
          text: "Menampilkan lini produk cat dan pelapis otomotif Huber secara informatif bagi bengkel body repair, toko cat, dan dealer.",
        },
        {
          lead: "Responsif & Cepat Diakses",
          text: "Tampilan dirancang rapi dan cepat dimuat di perangkat mobile maupun desktop untuk mempermudah calon mitra menghubungi tim penjualan.",
        },
      ],
      archCaption: "[Frontend UI ↔ Backend Logic ↔ autoprimasukses.com]",
      challenge: {
        title: "Tantangan: Presentasi Katalog B2B & Kemudahan Kontak",
        body: "Menyajikan informasi distributor resmi dan ragam produk cat otomotif secara jelas agar bengkel, toko cat, dan dealer dapat langsung menemukan produk dan menghubungi tim.",
      },
      solution: {
        title: "Solusi: Arsitektur Web Fullstack Terstruktur",
        body: "Membangun antarmuka yang bersih, cepat, dan mobile-friendly dengan sistem backend serta struktur data yang rapi dan mudah dikelola.",
      },
      liveUrl: "https://www.autoprimasukses.com/",
      overview:
        "Pada proyek PT Auto Prima Sukses (autoprimasukses.com), saya berperan sebagai Fullstack Web Developer yang bertanggung jawab penuh atas pembangunan website dari sisi antarmuka pengguna (frontend) hingga server dan basis data (backend).\n\nPT Auto Prima Sukses adalah distributor resmi cat dan pelapis otomotif Huber di Jawa Timur yang melayani bengkel body repair, toko cat, dan dealer.",
    },
    {
      slug: "inhafi-web",
      title: "Portal Web INHAFI — Institut Agama Islam Hasan Jufri",
      cardTitle: "Web Frontend INHAFI",
      description:
        "Pengembangan antarmuka frontend web selama magang di Institut Agama Islam Hasan Jufri (INHAFI), Gresik.",
      tagline:
        "Membangun tampilan frontend web yang bersih, aksesibel, dan responsif untuk mendukung kebutuhan digital Institut Agama Islam Hasan Jufri.",
      status: "complete",
      moduleId: "#05_INHAFI",
      order: 5,
      thumbnailUrl: inhafiImg.src,
      thumbnailAlt: "Mockup laptop menampilkan portal web akademik INHAFI",
      tech: ["Frontend Web", "HTML/CSS", "JavaScript", "PHP"],
      specs: [
        { label: "Peran", value: "Frontend Web Developer" },
        { label: "Instansi", value: "IAI Hasan Jufri (INHAFI)" },
        { label: "Lokasi", value: "Gresik · Remote" },
        { label: "Periode", value: "Sep 2025 – Des 2025" },
      ],
      features: [
        {
          lead: "Antarmuka Web Akademik",
          text: "Menyusun halaman dan komponen frontend yang terstruktur agar informasi mudah ditemukan oleh civitas akademika.",
        },
        {
          lead: "Tata Letak Responsif",
          text: "Memastikan seluruh halaman tampil rapi dan mudah digunakan di berbagai ukuran layar, dari ponsel hingga desktop.",
        },
        {
          lead: "Kolaborasi Tim Jarak Jauh",
          text: "Bekerja selaras bersama tim pengembang secara remote untuk mengintegrasikan tampilan frontend dengan sistem backend.",
        },
      ],
      archCaption: "[Responsive Frontend ↔ Web Portal INHAFI]",
      challenge: {
        title: "Tantangan: Konsistensi UI & Kemudahan Akses",
        body: "Menyajikan struktur informasi institusi pendidikan agar tetap rapi, ringan dibuka, dan ramah bagi pengguna lintas perangkat.",
      },
      solution: {
        title: "Solusi: Markup Semantik & Layout Modular",
        body: "Menerapkan struktur HTML semantik, styling responsif yang konsisten, serta alur navigasi yang jelas di setiap halaman.",
      },
      overview:
        "Selama periode September 2025 – Desember 2025, saya menjalani magang jarak jauh sebagai Frontend Web Developer di Institut Agama Islam Hasan Jufri (INHAFI), Gresik, Jawa Timur.\n\nPeran saya berfokus pada pengembangan sisi frontend web — merancang dan mengimplementasikan tampilan antarmuka yang bersih, responsif, dan terintegrasi baik dengan kebutuhan sistem informasi institusi.",
    },
  ],
  posts: [
    {
      slug: "membangun-oryza-smart-flutter",
      title: "Membangun Aplikasi Mobile Oryza Smart hingga Tercatat HKI",
      description:
        "Pengalaman mengembangkan aplikasi mobile Flutter untuk ekosistem oryza.id di PT. Inovasi Utama Nusantara hingga memperoleh Surat Pencatatan Ciptaan DJKI.",
      pubDate: "2026-11-20",
      category: "Dev Log",
      tags: ["Flutter", "Dart", "HKI", "Mobile"],
      heroImageUrl: oryzaImg.src,
      heroImageAlt: "Mockup aplikasi mobile Oryza Smart",
      body: "Mengembangkan aplikasi mobile Oryza Smart selama magang di PT. Inovasi Utama Nusantara memberikan banyak pelajaran berharga tentang arsitektur Flutter yang bersih dan sinkronisasi API yang stabil.\n\nSelain fokus pada pengalaman pengguna yang cepat di perangkat mobile, kerja sama tim juga membawa karya ini memperoleh pencatatan resmi Hak Kekayaan Intelektual (HKI) Program Komputer dari DJKI Kementerian Hukum RI.",
    },
    {
      slug: "merancang-frontend-modern-kataloque",
      title: "Merancang Antarmuka Web Katalog yang Cepat & Responsif",
      description:
        "Catatan pengembangan frontend web untuk kataloque.com — mulai dari komponen modular, sistem grid, hingga optimasi tampilan mobile.",
      pubDate: "2026-06-15",
      category: "Guide",
      tags: ["Frontend", "TypeScript", "Tailwind"],
      heroImageUrl: kataloqueImg.src,
      heroImageAlt: "Antarmuka web katalog Kataloque",
      body: "Salah satu tantangan utama saat membangun platform katalog web seperti kataloque.com adalah menjaga antarmuka tetap ringan, mudah dipindai, dan nyaman digunakan di berbagai ukuran layar.\n\nDengan memisahkan komponen UI secara modular dan menjaga hierarki tipografi yang jelas, proses pengembangan bersama tim backend berjalan jauh lebih cepat dan rapi.",
    },
    {
      slug: "perjalanan-digitalisasi-siska",
      title: "Digitalisasi Absensi & Kartu Izin Siswa Lewat Aplikasi SISKA",
      description:
        "Bagaimana aplikasi SISKA dirancang untuk menyederhanakan pencatatan kehadiran dan perizinan siswa hingga meraih sertifikat HKI.",
      pubDate: "2025-11-25",
      category: "Tech",
      tags: ["SISKA", "App", "HKI"],
      heroImageUrl: siskaImg.src,
      heroImageAlt: "Mockup aplikasi SISKA",
      body: "Pencatatan izin dan absensi siswa secara manual sering kali menyulitkan rekapitulasi data. Melalui SISKA, alur input dan riwayat izin dibuat terstruktur agar lebih praktis dan transparan.\n\nKarya ini telah tercatat resmi pada DJKI Kementerian Hukum RI dengan Nomor Pencatatan 001028805.",
    },
  ],
  experience: portfolioData.experience.map((e) => ({
    ...e,
    skills: [...e.skills],
    ...(e.product ? { product: { ...e.product } } : {}),
  })),
  education: portfolioData.education.map((e) => ({ ...e })),
  hki: portfolioData.hki.map((h) => ({ ...h })),
  media: {
    youtubeChannelId: "UCG85urbAIg5UiMEiVvYTB_g",
    youtubeVideos: [
      {
        id: "gSPHzMi1u9Y",
        title: "PESAWAT KEBAKARAN 55 KALI & BAYI JADI PILOT?! | Banana Airways Indonesia",
      },
      {
        id: "umgHCNeQs0o",
        title: "The end of journey - RV THERE YET",
      },
      {
        id: "9YuJr8k8Joc",
        title: "Review Level 1 Game Criminal case",
      },
    ],
    tiktokUsername: "gustavogaming2",
  },
};
