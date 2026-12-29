import type { PixelIconName } from "@components/svg/pixel-icons";
import type { EducationItem, ExperienceItem, HkiItem } from "@config/types/configDataTypes";

export interface CmsProject {
  slug: string;
  title: string;
  cardTitle?: string;
  description: string;
  tagline: string;
  status: "complete" | "in-progress";
  moduleId: string;
  order: number;
  thumbnailUrl: string;
  thumbnailAlt: string;
  tech: string[];
  specs: { label: string; value: string }[];
  features: { lead: string; text: string }[];
  archCaption: string;
  challenge: { title: string; body: string };
  solution: { title: string; body: string };
  liveUrl?: string;
  hkiUrl?: string;
  overview: string;
}

export interface CmsPost {
  slug: string;
  title: string;
  description: string;
  pubDate: string; // YYYY-MM-DD
  category: string;
  tags: string[];
  heroImageUrl: string;
  heroImageAlt: string;
  body: string;
}

export interface CmsContent {
  site: {
    name: string;
    title: string;
    description: string;
    authorName: string;
    email: string;
    phone: string;
    whatsapp: string;
    socials: {
      github: string;
      linkedin: string;
      youtube: string;
      tiktok: string;
      instagram: string;
    };
  };
  profile: {
    avatarUrl: string;
    tagline: string;
    heading: string;
    role: string;
    years: string;
    bio: string[];
    shortBio: string;
    location: string;
    highlight: string;
    skills: { label: string; pct: number }[];
    statsHome: string[];
    statsProfile: string[];
  };
  home: {
    heading: string;
    intro: string;
    portraitCaption: string;
    contactPrompt: string;
  };
  techStack: { label: string; icon: PixelIconName }[];
  projects: CmsProject[];
  posts: CmsPost[];
  experience: ExperienceItem[];
  education: EducationItem[];
  hki: HkiItem[];
  media: {
    youtubeChannelId: string;
    youtubeVideos: { id: string; title: string }[];
    tiktokUsername: string;
  };
}
