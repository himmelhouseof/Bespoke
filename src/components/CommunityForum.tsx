import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, User, Share2, ThumbsUp, Calendar, Volume2, Send, Flame 
} from 'lucide-react';
import { ForumPost } from '../types';
import { ANNOUNCEMENTS } from '../data';

interface CommunityForumProps {
  forumPosts: ForumPost[];
  setForumPosts: React.Dispatch<React.SetStateAction<ForumPost[]>>;
  showToast: (msg: string, type?: "success" | "error" | "info") => void;
}

export default function CommunityForum({ 
  forumPosts, 
  setForumPosts, 
  showToast 
}: CommunityForumProps) {

  const [forumUsername, setForumUsername] = useState("");
  const [newPostRecipe, setNewPostRecipe] = useState("");
  const [newPostFormula, setNewPostFormula] = useState("");
  const [newPostContent, setNewPostContent] = useState("");

  const handlePostForum = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forumUsername.trim() || !newPostContent.trim()) {
      showToast("Mohon isi nama panggilan dan ulasan diskusi.", "error");
      return;
    }

    const newPost: ForumPost = {
      id: Date.now(),
      author: forumUsername.trim(),
      role: "Bronze Member",
      recipeName: newPostRecipe.trim() || "Aroma Cerita Khusus",
      formula: newPostFormula.trim() || "Rahasia Racikan",
      likes: 0,
      comments: 0,
      content: newPostContent.trim()
    };

    setForumPosts([newPost, ...forumPosts]);
    
    // Reset inputs
    setNewPostContent("");
    setNewPostRecipe("");
    setNewPostFormula("");
    showToast("Ulasan racikan baru berhasil dibagikan!", "success");
  };

  const handleLikePost = (postId: number) => {
    setForumPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 animate-fadeIn">
      {/* LEFT: FORM INPUT & POST LIST FEED */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* CREATE POST CARD */}
        <div className="bg-stone-900/60 border border-stone-800 rounded-3xl p-5 md:p-6 space-y-4 shadow-xl">
          <span className="text-[10px] text-amber-500 uppercase tracking-widest font-bold block font-mono flex items-center gap-1.5 animate-pulse">
            <MessageSquare className="w-4 h-4 text-amber-500" /> Share Racikan & Pengalaman Parfum Anda
          </span>
          
          <form onSubmit={handlePostForum} className="space-y-3 text-xs leading-relaxed">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Username / Panggilan</label>
                <input
                  type="text" 
                  required
                  placeholder="Contoh: AromaSiberia"
                  value={forumUsername}
                  onChange={(e) => setForumUsername(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-sans"
                />
              </div>
              <div>
                <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Nama Formula Ciptaan Anda</label>
                <input
                  type="text"
                  placeholder="Contoh: Oasis Imperial Spruce"
                  value={newPostRecipe}
                  onChange={(e) => setNewPostRecipe(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-serif"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Pembagian Persentase Notes (Opsional)</label>
              <input
                type="text"
                placeholder="Contoh: 30% Bergamot | 30% Siberian Pine | 40% Himalayan Wood"
                value={newPostFormula}
                onChange={(e) => setNewPostFormula(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-505 font-mono"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Ulasan / Kesan terhadap Wangi Anda</label>
              <textarea
                rows={3} 
                required
                placeholder="Bagikan ulasan Anda, ketahanan aroma di kulit, atau kisah di balik kustomisasi ramuan parfum yang dibuat oleh Perfumer Himmel..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-505 leading-relaxed font-light"
              />
            </div>

            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition shadow-md shadow-amber-500/10 flex items-center gap-1.5 cursor-pointer font-sans"
            >
              <Send className="w-3.5 h-3.5" /> Bagikan
            </button>
          </form>
        </div>

        {/* FEED LIST */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest font-bold text-stone-450 font-mono">Forum Diskusi Anggota Komunitas</h4>
          
          <div className="space-y-4">
            {forumPosts.map(post => (
              <div 
                key={post.id} 
                className="bg-stone-900 border border-stone-850 rounded-2xl p-5 space-y-4 shadow-md text-xs font-light"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-500/15 border border-amber-500/30 rounded-full flex items-center justify-center font-bold font-serif text-amber-500 select-none shadow-inner text-xs">
                      {post.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="font-bold text-stone-200 block text-xs">{post.author}</span>
                      <span className="text-[8px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-extrabold tracking-widest font-mono">
                        {post.role}
                      </span>
                    </div>
                  </div>
                  <span className="text-stone-500 text-[10px] flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" /> Baru Saja
                  </span>
                </div>

                {post.recipeName && (
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-850 space-y-1.5 shadow-sm">
                    <span className="text-[9px] text-stone-450 block uppercase tracking-wider font-bold font-mono">
                      Cetak Resep: {post.recipeName}
                    </span>
                    <p className="font-mono text-amber-400 font-bold text-[11px] select-all">
                      {post.formula}
                    </p>
                  </div>
                )}

                <p className="text-stone-300 leading-relaxed text-[11px] font-light">
                  "{post.content}"
                </p>

                <div className="flex gap-4 pt-3.5 border-t border-stone-850 text-stone-450 text-[11px] font-mono select-none">
                  <button 
                    onClick={() => handleLikePost(post.id)} 
                    className="hover:text-amber-500 flex items-center gap-1 transition cursor-pointer"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> <span>{post.likes}</span> Suka
                  </button>
                  <span className="flex items-center gap-1">
                    <Share2 className="w-3.5 h-3.5 text-stone-500" /> <span>{post.comments}</span> Komentar
                  </span>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RIGHT: papan pengumuman/announcements */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-stone-900/60 border border-stone-800 rounded-3xl p-5 space-y-4 shadow-xl">
          <h3 className="text-xs uppercase tracking-widest font-bold text-amber-500 flex items-center gap-1.5 font-mono">
            <Volume2 className="w-4 h-4 text-amber-500 animate-bounce" /> Papan Pengumuman Resmi
          </h3>

          <div className="space-y-4">
            {ANNOUNCEMENTS.map(ann => (
              <div 
                key={ann.id} 
                className="bg-stone-950 p-4 rounded-xl border border-stone-850 space-y-2 text-xs font-light shadow-md"
              >
                <div className="flex justify-between items-center text-[9px] text-stone-500 font-mono">
                  <span>{ann.date}</span>
                  <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 font-extrabold px-1.5 py-0.2 rounded tracking-widest">
                    OFFICIAL
                  </span>
                </div>
                <h4 className="font-serif font-bold text-stone-200 text-xs leading-snug">{ann.title}</h4>
                <p className="text-stone-400 text-[10px] leading-relaxed font-light">{ann.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
