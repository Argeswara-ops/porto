// Shared project & achievement thumbnails (Cinematic Modern Cozy editorial visuals).
import autoPrimaSukses from "@images/projects/auto-prima-sukses.jpg";
import inhafiWeb from "@images/projects/inhafi-web.jpg";
import kataloque from "@images/projects/kataloque.jpg";
import oryzaSmart from "@images/projects/oryza-smart.jpg";
import siskaApp from "@images/projects/siska-app.jpg";

export interface DemoThumb {
  image: ImageMetadata;
  imageAlt: string;
}

export const demoThumbs = {
  retroChat: {
    image: oryzaSmart,
    imageAlt: "Mockup aplikasi mobile Oryza Smart",
  },
  retroDeploy: {
    image: autoPrimaSukses,
    imageAlt: "Visual studio cat otomotif PT Auto Prima Sukses",
  },
  cliQuest: {
    image: siskaApp,
    imageAlt: "Mockup aplikasi absensi dan kartu izin siswa SISKA",
  },
  pixelArt: {
    image: kataloque,
    imageAlt: "Mockup platform katalog web Kataloque",
  },
  cssGrid: {
    image: inhafiWeb,
    imageAlt: "Mockup portal web akademik INHAFI",
  },
  floppyDisk: {
    image: oryzaSmart,
    imageAlt: "Ekosistem aplikasi mobile Oryza Smart di PT. Inovasi Utama Nusantara",
  },
} satisfies Record<string, DemoThumb>;
