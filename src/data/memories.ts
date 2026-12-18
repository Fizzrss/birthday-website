export interface MemoryStoryItem {
  id: number;
  image: string;
  video?: string;
  title: string;
  description: string;
  zoom?: number;
  zoomOrigin?: string;
}

/**
 * Konfigurasi 10 foto kenangan untuk Horizontal Carousel Story (Memory Lane).
 * Urutan harus mengikuti nomor 1 sampai 10 dengan path lokal di public/images/.
 */
export const MEMORY_STORIES: MemoryStoryItem[] = [
  {
    id: 1,
    image: "/images/memori1.JPG",
    title: "The Very First Chapter",
    description:
      "Dari sini semua cerita dimulai — langkah kecil yang penuh rasa ingin tahu dan tawa polos yang selalu menghangatkan hati. Setiap detailnya masih terasa begitu hidup sampai hari ini.",
    zoom: 1.55,
    zoomOrigin: "48% 44%",
  },
  {
    id: 2,
    image: "/images/memori2.jpeg",
    title: "Little Sunshine",
    description:
      "Senyum paling jujur dari masa kecil yang penuh warna. Di balik potret sederhana ini, ada begitu banyak kebahagiaan kecil yang tumbuh bersama waktu.",
  },
  {
    id: 3,
    image: "/images/memori3.jpeg",
    title: "Through Quiet Days",
    description:
      "Bahkan di hari-hari yang terasa berbeda dan penuh tantangan, kamu selalu punya cara untuk tetap tersenyum. Momen ini jadi pengingat betapa kuatnya dirimu.",
  },
  {
    id: 4,
    image: "/images/memori4.jpeg",
    title: "Campus Adventures",
    description:
      "Babak baru dengan cerita baru, kesibukan baru, dan tawa di sela-sela rutinitas. Setiap langkah di fase ini membentuk versi dirimu yang semakin luar biasa.",
  },
  {
    id: 5,
    image: "/images/memori5.JPG",
    title: "Golden Hour Smiles",
    description:
      "Ada momen-momen yang tidak perlu alasan besar untuk terasa spesial. Cukup suasana yang hangat, tawa yang lepas, dan detik yang ingin diulang berkali-kali.",
    zoom: 1.5,
    zoomOrigin: "50% 54%",
  },
  {
    id: 6,
    image: "/images/memori6.JPG",
    title: "Captured in Time",
    description:
      "Satu frame sederhana yang menyimpan begitu banyak cerita di baliknya. Kadang kebahagiaan hadir dalam bentuk paling tenang dan apa adanya.",
  },
  {
    id: 7,
    image: "/images/memori7.JPG",
    title: "Side by Side",
    description:
      "Perjalanan selalu terasa lebih ringan ketika ada momen berharga yang bisa dikenang bersama. Foto ini adalah salah satu bukti bahwa hari-hari baik selalu layak dirayakan.",
    zoom: 1.5,
    zoomOrigin: "50% 50%",
  },
  {
    id: 8,
    image: "/images/memori8.jpeg",
    title: "Sweet Little Pause",
    description:
      "Berhenti sejenak dari riuhnya hari untuk menikmati hal-hal kecil yang bikin hati senang. Karena kamu selalu pantas mendapatkan jeda yang manis.",
  },
  {
    id: 9,
    image: "/images/memori9.png",
    title: "Growing & Glowing",
    description:
      "Melihatmu bertumbuh sejauh ini adalah hal yang paling membanggakan. Semakin dewasa, semakin bersinar, dan tetap membawa kehangatan yang sama.",
  },
  {
    id: 10,
    image: "/images/memori10.jpeg",
    video: "/images/videomemori.mp4",
    title: "Today & All Tomorrows",
    description:
      "Babak terbaru yang penuh harapan baik dan kemungkinan baru. Selamat ulang tahun — semoga lebih banyak kenangan indah menantimu di depan sana.",
  },
];
