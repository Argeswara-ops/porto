import { type SiteDataProps } from "./types/configDataTypes";

// Site metadata. Edit with your project's details.
const siteData = {
  name: "Argeswara",
  title: "Argeswara Pradana Karamullah — Developer & Content Creator",
  description:
    "Portfolio Argeswara Pradana Karamullah — Frontend, Mobile (Flutter), Fullstack Web Developer, dan YouTuber (@ArgesYt) asal Sidoarjo, mahasiswa Teknik Informatika Politeknik Negeri Jember PSDKU 4 Sidoarjo dengan 2 HKI terdaftar DJKI.",

  author: {
    name: "Argeswara Pradana Karamullah",
    email: "argeswaraa@gmail.com",
    phone: "087851697466",
    whatsapp:
      "https://wa.me/6287851697466?text=Halo%20Argeswara%2C%20saya%20ingin%20berdiskusi%20atau%20berkolaborasi!",
    // Ships EMPTY on purpose: BaseHead only emits `twitter:creator` when this is set, so an unfilled
    // template omits the tag rather than attributing every page to a handle that doesn't exist.
    twitter: "",
  },

  defaultImage: {
    src: "/og.jpg",
    alt: "Argeswara Pradana Karamullah — Portfolio",
  },

  // Social/profile URLs, surfaced as the Organization `sameAs` in JSON-LD (see @js/schema) AND used
  // by @config/socialData to point the footer row, the home contact chips and the contact InfoCards
  // at your real profiles. **Fill this before launch:** while it is empty those links fall back to
  // bare platform home pages (github.com, linkedin.com, discord.gg, …).
  // e.g. ["https://x.com/yourhandle", "https://github.com/yourorg"]
  sameAs: [
    "https://github.com/Argeswara-ops",
    "https://www.linkedin.com/in/argeswaraa",
    "https://www.youtube.com/@ArgesYt",
    "https://www.tiktok.com/@gustavogaming2",
    "https://www.instagram.com/argeswara_",
  ],
} satisfies SiteDataProps;

export default siteData;
