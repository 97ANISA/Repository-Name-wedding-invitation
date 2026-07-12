import type { WeddingData } from "@/types/wedding";

export const wedding: WeddingData = {
  info: {
    title: "The Wedding Of",
    subtitle:
      "Dengan memohon rahmat Allah SWT kami mengundang Anda.",
  },

  settings: {
    showMusic: true,
    showCountdown: true,
    showStory: true,
    showGallery: true,
    showGift: true,
    showRSVP: true,
    showWishes: true,
  },

  theme: {
    primary: "#8A9A5B",
    secondary: "#D4AF37",
    background: "#F8F6F2",
    text: "#2F2F2F",
  },

  guest: "Bapak / Ibu / Saudara",

  groom: {
    fullName: "Mahameru Bataranaya",
    nickname: "Meru",
    father: "Bapak Jemian Prasetyo Wibisana",
    mother: "Ibu Livia Arselia",
    photo: "/images/couple/groom.jpg",
  },

  bride: {
    fullName: "Kanaya Ayu Riswara",
    nickname: "Kanaya",
    father: "Bapak Surya",
    mother: "Ibu Lestari",
    photo: "/images/couple/bride.jpg",
  },

  events: [
    {
      title: "Akad Nikah",
      date: "Sabtu, 12 Desember 2026",
      time: "09.00 WIB",
      venue: "Masjid Istiqlal",
      city: "Jakarta",
      maps: "https://maps.app.goo.gl/xxxxx",
    },
    {
      title: "Resepsi",
      date: "Sabtu, 12 Desember 2026",
      time: "11.00 WIB",
      venue: "Ballroom Nusantara",
      city: "Jakarta",
      maps: "https://maps.app.goo.gl/yyyyy",
    },
  ],

  story: [
    {
      year: "2021",
      title: "Pertama Bertemu",
      description:
        "Awal perkenalan kami yang sederhana namun penuh makna.",
    },
    {
      year: "2025",
      title: "Lamaran",
      description:
        "Kami memutuskan melangkah ke jenjang yang lebih serius bersama keluarga.",
    },
    {
      year: "2026",
      title: "Pernikahan",
      description:
        "Dengan izin Allah SWT kami memulai perjalanan hidup bersama.",
    },
  ],

  gifts: [
    {
      bank: "BCA",
      number: "1234567890",
      name: "Mahameru Bataranaya",
    },
    {
      bank: "Mandiri",
      number: "9876543210",
      name: "Kanaya Ayu Riswara",
    },
  ],

  gallery: [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
    "/images/gallery/5.jpg",
    "/images/gallery/6.jpeg",
  ],

  music: {
    enabled: true,
    src: "/music/wedding.mp3",
  },

  footer: {
    title: "Thank You",
    copyright: "Made with ❤️",
  },
};