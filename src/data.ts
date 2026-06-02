import { Order, LoyaltyUser, ForumPost, Announcement } from "./types";

export const INITIAL_ORDERS: Order[] = [
  {
    id: "HIM-9821",
    customerName: "Ahmad Rifai",
    email: "ahmad.rifai@gmail.com",
    phone: "08123456789",
    category: "Premium Bespoke (50ml)",
    price: 1000000,
    pointsEarned: 150, 
    perfumeName: "Siberian Oasis",
    scentStory: "Berjalan di tengah hutan pinus basah Siberia sesaat setelah hujan deras, memegang cangkir teh rempah hangat.",
    plateText: "Ahmad Rifai - Founder Reserve",
    formula: {
      top: "Siberian Bergamot & Wet Mint (Natural)",
      middle: "Himalayan Cedarwood (Premium Natural)",
      base: "Imperial Ambergris Royale (Ultra Rare Natural)"
    },
    status: "Curing", 
    notes: "Tolong pastikan aroma ambergris-nya matang sempurna selama curing.",
    createdAt: "2026-06-01"
  },
  {
    id: "HIM-4311",
    customerName: "Sabrina Putri",
    email: "sabrina.p@yahoo.com",
    phone: "087788990011",
    category: "Standard Bespoke (50ml)",
    price: 500000,
    pointsEarned: 60, 
    perfumeName: "Parisian Jasmine",
    scentStory: "Duduk santai di kedai kopi vintage Paris sambil membaca buku tua, dengan aroma bunga melati merebak dari taman sebelah.",
    plateText: "N/A", 
    formula: {
      top: "Italian Lemon & Roasted Coffee",
      middle: "French Jasmine & Lavender",
      base: "Mysore Sandalwood & White Patchouli"
    },
    status: "Formulasi",
    notes: "Gunakan tutup botol kayu walnut gelap jika ada.",
    createdAt: "2026-06-02"
  },
  {
    id: "HIM-1205",
    customerName: "Budi Santoso",
    email: "budi.s@outlook.com",
    phone: "085211223344",
    category: "Basic Bespoke (30ml)",
    price: 200000,
    pointsEarned: 20, 
    perfumeName: "Sun-kissed Bali",
    scentStory: "Aroma segar buah-buahan tropis manis untuk berjemur di pantai Bali yang cerah ceria.",
    plateText: "N/A", 
    formula: {
      top: "Sweet Orange & Mandarin Accord",
      middle: "Tropical Mango & Orchid Blossom",
      base: "Creamy Vanilla & Clean White Musk"
    },
    status: "Siap Kirim",
    notes: "Aroma manis segar tahan lama.",
    createdAt: "2026-05-30"
  }
];

export const INITIAL_LOYALTY: LoyaltyUser[] = [
  { phone: "08123456789", name: "Ahmad Rifai", points: 12500, tier: "Gold Member (Premium Natural Access)" },
  { phone: "087788990011", name: "Sabrina Putri", points: 2800, tier: "Silver Member (Standard Custom Plates)" },
  { phone: "085211223344", name: "Budi Santoso", points: 800, tier: "Bronze Member (Basic Custom)" }
];

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 1,
    author: "Rian_Himmelist",
    role: "Gold Member",
    recipeName: "Imperial Forest Rain",
    formula: "Bergamot Natural 20% | Pine Needle 30% | Real Ambergris 50%",
    likes: 42,
    comments: 11,
    content: "Sangat bersyukur memesan paket Premium Bespoke di Himmel! Saya menulis cerita tentang hutan cedar Siberia dan mereka meracik esens pinus natural berpadu dengan Ambergris asli. Hasil aromanya hangat, earthy, basah, namun megah berkelas murni!"
  },
  {
    id: 2,
    author: "Citra_Dewi",
    role: "Silver Member",
    recipeName: "Lavender Book Cafe",
    formula: "Sweet Lemon 30% | French Lavender 40% | Sandalwood 30%",
    likes: 19,
    comments: 4,
    content: "Pesan paket Standard Bespoke luar biasa memuaskan. Label plat logam kuningan emas bawaan di botolnya dan tutup kayunya memberikan kesan vintage yang mahal sekali saat dipajang di meja rias."
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    title: "Restorasi Private Vault: Stok Imperial Ambergris & Oud Alami Kembali Melimpah!",
    date: "2026-06-02",
    content: "Bagi para pemesan Premium Bespoke, kami baru saja menerima pasokan murni Ambergris laut alami dan minyak Atsiri Oud vintage dari Assam India Timur. Nikmati esens murni murni tanpa bahan sintetis."
  },
  {
    id: 2,
    title: "Pengenalan Label Plat Metal Emas Eksklusif Standard Bespoke",
    date: "2026-05-28",
    content: "Tingkatkan estetika botol Anda. Pembelian kategori Standard Bespoke kini dilengkapi label plat logam kuningan premium, dipasang kokoh bersama tutup kayu solid berulir."
  }
];
