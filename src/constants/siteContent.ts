import { GalleryItem, PageMetadata, Service, Testimonial } from "@/types";

const services: Service[] = [
  {
    title: "Jahit Baru",
    description:
      "Jahit pakaian sesuai ukuran dan gaya pilihan, rapi sampai detail terkecil.",
    highlights: ["Konsultasi ukuran", "Finishing halus", "Pengerjaan tepat waktu"],
  },
  {
    title: "Vermak Cepat",
    description:
      "Perbaikan panjang, lebar, atau bentuk pakaian agar nyaman dipakai kembali.",
    highlights: ["Proses ringkas", "Cocok untuk kerja harian", "Hasil presisi"],
  },
  {
    title: "Ganti Resleting",
    description:
      "Resleting rusak diganti dengan bahan kuat untuk celana, jaket, dan dress.",
    highlights: ["Material berkualitas", "Jahitan kuat", "Hemat biaya"],
  },
  {
    title: "Permak Seragam",
    description:
      "Penyesuaian seragam sekolah, kantor, dan komunitas agar pas di badan.",
    highlights: ["Ukuran rapi", "Siap dipakai", "Cocok untuk tim"],
  },
  {
    title: "Kebaya & Gamis",
    description:
      "Jahit dan perbaiki busana formal dengan detail elegan sesuai acara.",
    highlights: ["Detail halus", "Bahan lembut", "Tampil percaya diri"],
  },
  {
    title: "Perbaikan Jeans",
    description:
      "Tambal sobekan, kecilkan pinggang, atau rapikan kaki celana jeans.",
    highlights: ["Teknik kuat", "Model tetap keren", "Tahan lama"],
  },
];

const galleryItems: GalleryItem[] = [
  {
    title: "Proses Pengukuran",
    description: "Pengukuran detail agar jatuhnya pas di badan.",
    imageSrc: "/images/gallery-measure.svg",
    imageAlt: "Tailor measuring fabric on table",
  },
  {
    title: "Detail Jahitan",
    description: "Finishing rapi untuk hasil yang terlihat profesional.",
    imageSrc: "/images/gallery-stitch.svg",
    imageAlt: "Closeup of neat stitching on garment",
  },
  {
    title: "Vermak Cepat",
    description: "Perbaikan cepat untuk pakaian harian dan kerja.",
    imageSrc: "/images/gallery-adjust.svg",
    imageAlt: "Tailor adjusting clothing on mannequin",
  },
  {
    title: "Koleksi Rahma Tailor",
    description: "Pilihan bahan dan model yang nyaman dipakai.",
    imageSrc: "/images/gallery-fabric.svg",
    imageAlt: "Fabric rolls arranged in studio",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Nadia Putri",
    role: "Pegawai Kantor",
    quote:
      "Jahitannya rapi banget. Seragam kerja saya jadi pas dan terlihat lebih profesional.",
    location: "Cilodong, Depok",
  },
  {
    name: "Rizky Hadi",
    role: "Mahasiswa",
    quote:
      "Vermaknya cepat, besoknya sudah selesai. Harga juga bersahabat.",
    location: "Sukamaju, Depok",
  },
  {
    name: "Sari Wulandari",
    role: "Ibu Rumah Tangga",
    quote:
      "Ganti resleting jaket suami jadi kuat lagi. Pelayanannya ramah.",
    location: "Cilodong, Depok",
  },
  {
    name: "Ahmad Fauzi",
    role: "Pelaku UMKM",
    quote:
      "Kebaya pesanan klien saya dikerjakan detail. Hasilnya elegan.",
    location: "Tapos, Depok",
  },
];

const seo: PageMetadata = {
  title: "Rahma Tailor - Jasa Jahit & Vermak Pakaian Cilodong Depok",
  description:
    "Rahma Tailor melayani jasa jahit dan vermak pakaian di Cilodong, Kota Depok. Konsultasi cepat via WhatsApp 082111244620 dengan hasil rapi dan tepat waktu.",
  keywords: [
    "Rahma Tailor",
    "jasa jahit Depok",
    "vermak pakaian Cilodong",
    "jahit baju Depok",
    "permak pakaian Depok",
    "Jasa Sumur Bor Depok",
    "Pengeboran Air Tanah",
    "Sanyo Depok",
    "Deep Well Drilling Indonesia",
  ],
};

export const siteContent = {
  services,
  galleryItems,
  testimonials,
  seo,
};
