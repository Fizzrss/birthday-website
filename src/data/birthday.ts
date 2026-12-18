export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  dateLabel: string;
  rotation: number;
  pinColor: "coral" | "yellow" | "blue" | "ocean";
}

export interface BirthdayConfig {
  recipientName: string;
  senderName: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroMusicCta: string;
  memoriesTitle: string;
  memoriesSubtitle: string;
  photos: MemoryPhoto[];
  letterTitle: string;
  letterCta: string;
  letterGreeting: string;
  letterParagraphs: string[];
  letterClosing: string;
  surpriseTitle: string;
  surpriseSubtitle: string;
  surpriseCta: string;
  surpriseRevealedTitle: string;
  surpriseMessage: string;
  music: {
    title: string;
    artist: string;
    src: string;
  };
  footerMessage: string;
}

/**
 * Konfigurasi utama konten website ulang tahun.
 * Ubah data di bawah ini untuk menyesuaikan nama, foto, surat, kejutan, dan lagu.
 */
export const BIRTHDAY_DATA: BirthdayConfig = {
  recipientName: "Ainin",
  senderName: "Someone Who Cares",
  heroBadge: "A SPECIAL DAY FOR SOMEONE SPECIAL",
  heroHeadline: "HAPPY BIRTHDAY!",
  heroSubtitle:
    "Hari ini adalah hari tentangmu — penuh tawa, kenangan manis, dan harapan terbaik untuk setiap langkah barumu.",
  heroPrimaryCta: "Let's Celebrate",
  heroMusicCta: "Play Music",

  memoriesTitle: "A Little Collection of Memories",
  memoriesSubtitle:
    "Empat potongan momen favorit yang selalu bikin senyum tiap kali diingat. Klik foto untuk melihat lebih dekat!",
  photos: [
    {
      id: "mem-1",
      src: "/images/fotokecil1.jpeg",
      alt: "Potret masa kecil yang menggemaskan",
      caption: "Versi mini yang penuh rasa ingin tahu dan senyum paling polos.",
      dateLabel: "Little Chapter",
      rotation: -3,
      pinColor: "coral",
    },
    {
      id: "mem-2",
      src: "/images/fotokampus.jpeg",
      alt: "Momen berharga di masa kampus",
      caption: "Langkah besar, cerita baru, dan tawa di sela-sela kesibukan.",
      dateLabel: "Campus Days",
      rotation: 2.5,
      pinColor: "blue",
    },
    {
      id: "mem-3",
      src: "/images/fotomakanice.jpeg",
      alt: "Momen santai menikmati makanan manis",
      caption: "Kebahagiaan sederhana: camilan enak dan suasana hati yang hangat.",
      dateLabel: "Sweet Treat",
      rotation: -2,
      pinColor: "yellow",
    },
    {
      id: "mem-4",
      src: "/images/ainin1.jpeg",
      alt: "Potret terbaru yang penuh pesona",
      caption: "Semakin bertumbuh, semakin kuat, dan tetap jadi dirimu yang luar biasa.",
      dateLabel: "Today & Beyond",
      rotation: 2,
      pinColor: "coral",
    },
  ],

  letterTitle: "A Little Letter Just For You",
  letterCta: "Open My Letter",
  letterGreeting: "Dear Ainin,",
  letterParagraphs: [
    "Selamat ulang tahun! Di hari yang spesial ini, aku cuma mau kamu tahu betapa berharganya dirimu dan betapa banyak hal baik yang pantas kamu dapatkan.",
    "Terima kasih sudah terus melangkah sejauh ini dengan caramu sendiri. Semua hal kecil yang kamu perjuangkan diam-diam adalah bukti betapa kuatnya hatimu.",
    "Semoga di usia yang baru ini, setiap langkahmu selalu dimudahkan, dikelilingi tawa yang tulus, dan diberi ketenangan dalam setiap pilihanmu.",
    "Apa pun yang menantimu di depan nanti, jangan pernah lupa untuk tetap menyayangi dirimu sendiri, ya.",
  ],
  letterClosing: "With lots of warmth & good wishes,",

  surpriseTitle: "Make A Wish!",
  surpriseSubtitle:
    "Pejamkan mata sebentar, simpan satu harapan paling spesial di hatimu, lalu tiup lilinnya!",
  surpriseCta: "I Made a Wish!",
  surpriseRevealedTitle: "Yay! Your Wish Is On Its Way!",
  surpriseMessage:
    "Semoga setiap doa baikmu hari ini diaminkan semesta. Terus bersinar, terus bahagia, dan jangan pernah ragu untuk merayakan dirimu sendiri!",

  music: {
    title: "Lilin Kecil",
    artist: "Birthday Soundtrack",
    src: "/music/birthday-song.mp3",
  },

  footerMessage:
    "Semoga tahun barumu dipenuhi petualangan seru, tawa hangat, dan kebahagiaan tanpa henti.",
};
