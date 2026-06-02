export interface Formula {
  top: string;
  middle: string;
  base: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  category: string;
  price: number;
  pointsEarned: number;
  perfumeName: string;
  scentStory: string;
  plateText?: string;
  formula: Formula;
  status: string; /* "Pesanan", "Formulasi", "Curing", "Siap Kirim", "Selesai" */
  notes: string;
  createdAt: string;
}

export interface LoyaltyUser {
  phone: string;
  name: string;
  points: number;
  tier: string;
}

export interface ForumPost {
  id: number;
  author: string;
  role: string;
  recipeName: string;
  formula: string;
  likes: number;
  comments: number;
  content: string;
}

export interface Announcement {
  id: number;
  title: string;
  date: string;
  content: string;
}
