import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, FlaskConical, Search, Crown, MessageSquare, Settings, 
  Trash2, Sparkles, Droplet, AlignCenter 
} from 'lucide-react';

import { Order, LoyaltyUser, ForumPost } from './types';
import { INITIAL_ORDERS, INITIAL_LOYALTY, INITIAL_FORUM_POSTS } from './data';

// Component Imports
import ScentLab from './components/ScentLab';
import Tracking from './components/Tracking';
import LoyaltyClub from './components/LoyaltyClub';
import CommunityForum from './components/CommunityForum';
import OwnerDashboard from './components/OwnerDashboard';

// Helper for local state query
const getLocalData = <T,>(key: string, backup: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : backup;
  } catch (e) {
    return backup;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("beranda");
  
  // Persistent data state
  const [orders, setOrders] = useState<Order[]>(() => getLocalData('himmel_orders_v2', INITIAL_ORDERS));
  const [loyaltyUsers, setLoyaltyUsers] = useState<LoyaltyUser[]>(() => getLocalData('himmel_loyalty_v2', INITIAL_LOYALTY));
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(() => getLocalData('himmel_forum_v2', INITIAL_FORUM_POSTS));

  // Dynamic context transfer states
  const [searchOrderId, setSearchOrderId] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("standard");

  // Notifications and confirm states
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [deleteConfirmOrderId, setDeleteConfirmOrderId] = useState<string | null>(null);

  // Synchronizers
  useEffect(() => {
    localStorage.setItem('himmel_orders_v2', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('himmel_loyalty_v2', JSON.stringify(loyaltyUsers));
  }, [loyaltyUsers]);

  useEffect(() => {
    localStorage.setItem('himmel_forum_v2', JSON.stringify(forumPosts));
  }, [forumPosts]);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleNavigateWithContext = (tabId: string, prefiledOrderId?: string) => {
    if (prefiledOrderId) {
      setSearchOrderId(prefiledOrderId);
    }
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryAndBuild = (category: string) => {
    setSelectedCategory(category);
    setActiveTab("generator");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
    setDeleteConfirmOrderId(null);
    showToast(`Pesanan ${id} berhasil dihapus dari antrean internal.`, "success");
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 font-sans flex flex-col antialiased selection:bg-amber-500/35 selection:text-white">
      
      {/* GLOBAL TOAST BANNER */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-2xl max-w-sm bg-stone-900/90 backdrop-blur-md border-amber-500/25"
          >
            <div className="text-xl">
              {notification.type === "success" ? "✨" : notification.type === "error" ? "⚠️" : "ℹ️"}
            </div>
            <p className="text-xs text-stone-200 leading-tight font-medium font-sans">
              {notification.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONFIRMATION DIALOG MODAL */}
      <AnimatePresence>
        {deleteConfirmOrderId && (
          <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-stone-900 border border-red-500/35 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl"
            >
              <h4 className="text-sm font-bold uppercase tracking-wider text-red-400 font-mono">Konfirmasi Hapus Formula</h4>
              <p className="text-xs text-stone-300 leading-relaxed font-light">
                Apakah Anda benar-benar yakin ingin menghapus data pemesanan <span className="font-mono font-bold text-amber-400">{deleteConfirmOrderId}</span> dari sistem pengerjaan internal? Tindakan ini bersifat permanen.
              </p>
              <div className="flex gap-2 justify-end pt-2">
                <button 
                  onClick={() => setDeleteConfirmOrderId(null)} 
                  className="px-4 py-2 bg-stone-800 text-stone-350 rounded-xl text-xs hover:bg-stone-750 transition cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  onClick={() => handleDeleteOrder(deleteConfirmOrderId)} 
                  className="px-4 py-2 bg-red-650 text-white font-bold rounded-xl text-xs hover:bg-red-500 transition cursor-pointer"
                >
                  Hapus Permanen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* LUXURY STATUS BRAND HEADER BAR */}
      <header className="border-b border-amber-500/10 bg-stone-900/60 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo & Brand Slogan */}
          <div 
            onClick={() => setActiveTab("beranda")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-amber-500/20 to-stone-900 rounded-xl flex items-center justify-center border border-amber-500/20 group-hover:border-amber-505 transition-all">
              <Droplet className="w-5.5 h-5.5 text-amber-505" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-widest text-amber-500 font-serif">HIMMEL EXTENDED</h1>
              <p className="text-[10px] text-stone-400 uppercase tracking-widest font-light font-sans">The Personal Bespoke Experience</p>
            </div>
          </div>

          {/* Navigation Bar Tabs */}
          <nav className="flex flex-wrap gap-1.5 md:gap-2.5 justify-center">
            {[
              { id: "beranda", label: "Beranda", icon: <Home className="w-4 h-4" /> },
              { id: "generator", label: "Lab Scent", icon: <FlaskConical className="w-4 h-4" /> },
              { id: "tracking", label: "Cek Status", icon: <Search className="w-4 h-4" /> },
              { id: "loyalty", label: "Loyalty Club", icon: <Crown className="w-4 h-4" /> },
              { id: "forum", label: "Diskusi", icon: <MessageSquare className="w-4 h-4" /> },
              { id: "admin", label: "Himmel Owner", icon: <Settings className="w-4 h-4" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== "tracking") {
                    setSearchOrderId("");
                  }
                }}
                className={`px-3 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 font-bold"
                    : "bg-stone-900/40 text-stone-300 hover:bg-stone-800 hover:text-amber-400"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* MAIN CONTAINER WORKSPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        
        {/* ================= TAB 1: LANDING BERANDA ================= */}
        {activeTab === "beranda" && (
          <div className="space-y-12 animate-fadeIn">
            
            {/* Visual Header Banner */}
            <div className="relative rounded-3xl overflow-hidden border border-stone-805 bg-stone-900/20 p-8 md:p-14 text-center flex flex-col items-center justify-center space-y-6">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-stone-950/40 to-stone-950 pointer-events-none" />
              <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] tracking-widest uppercase font-bold font-mono">
                ✨ THE EXQUISITE IDENTITY IN A BOTTLE
              </div>
              <h2 className="text-3xl md:text-5xl font-serif font-extrabold tracking-tight max-w-3xl leading-tight text-stone-100">
                Ubah Imajinasi Menjadi <span className="text-amber-500 italic">Karya Seni Yang Wangi</span>.
              </h2>
              <p className="text-stone-400 text-xs md:text-sm max-w-xl leading-relaxed font-light">
                Himmel Extended menghadirkan ekosistem personal bespoke terlengkap. Ciptakan wewangian kustom murni dari deskripsi cerita Anda atau melalui kuisioner matcher pintar, pantau tahap curing aromatik, dan dapatkan poin loyalitas istimewa.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button 
                  onClick={() => handleNavigateWithContext("generator")} 
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold px-6 py-3 rounded-xl transition duration-300 shadow-lg shadow-amber-500/20 flex items-center gap-2 text-xs cursor-pointer text-nowrap"
                >
                  <FlaskConical className="w-4 h-4 shrink-0" /> Mulai Racik di Lab Scent
                </button>
                <button 
                  onClick={() => handleNavigateWithContext("loyalty")} 
                  className="bg-stone-900/80 hover:bg-stone-800 text-amber-500 border border-amber-500/25 font-bold px-6 py-3 rounded-xl transition duration-300 text-xs cursor-pointer text-nowrap"
                >
                  👑 Pelajari Benefit Loyalty Club
                </button>
              </div>
            </div>

            {/* THREE-TIER PRODUCT SEGMENTATION */}
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <h3 className="text-xs uppercase tracking-widest font-bold text-amber-500 font-mono">KATALOG LAYANAN BESPOKE</h3>
                <h4 className="text-xl md:text-2xl font-serif font-bold text-stone-200">Kebebasan Kreasi Ramuan Aromatik Anda</h4>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                
                {/* Bronze / Basic Bespoke */}
                <div className="bg-stone-900/30 border border-stone-800 rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/10 transition-all duration-300 shadow-lg">
                  <div className="space-y-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-800 text-stone-400 text-[9px] font-bold tracking-wider uppercase block w-max font-mono">🥉 Bronze Level Access</span>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-stone-100">Basic Bespoke</h4>
                      <p className="text-[10px] text-stone-450 mt-1 uppercase tracking-widest font-bold font-mono">Botol Sleek 30ml</p>
                    </div>
                    <div className="text-2xl font-bold text-amber-500 font-mono">Rp 200.000</div>
                    <div className="h-px bg-stone-800" />
                    <ul className="text-xs text-stone-300 space-y-2.5 font-light">
                      <li className="flex items-center gap-2">✓ <span className="font-semibold text-stone-200">Custom sesuai impian</span> cerita Anda</li>
                      <li className="flex items-center gap-2">✓ Konsentrasi <span className="font-bold text-amber-400">EDP (Eau de Parfum)</span></li>
                      <li className="flex items-center gap-2">✓ Botol Standard Minimalis Sleek</li>
                      <li className="flex items-center gap-2">✓ Dapatkan <span className="text-amber-500 font-bold font-mono">+20 Poin</span> langsung</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => handleSelectCategoryAndBuild("basic")}
                    className="w-full bg-stone-800 hover:bg-stone-750 text-stone-200 py-2.5 rounded-xl text-xs font-bold transition mt-6 cursor-pointer"
                  >
                    Mulai basic
                  </button>
                </div>

                {/* Silver / Standard Bespoke */}
                <div className="bg-stone-900/50 border border-amber-500/30 rounded-2xl p-6 flex flex-col justify-between relative ring-1 ring-amber-500/5 hover:border-amber-500/40 transition-all duration-300 shadow-xl">
                  <div className="absolute -top-3 right-6 bg-amber-500 text-stone-950 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-widest uppercase font-mono shadow-md">
                    POPULER
                  </div>
                  
                  <div className="space-y-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[9px] font-bold tracking-wider uppercase block w-max font-mono">🥈 Silver Level Access</span>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-stone-105">Standard Bespoke</h4>
                      <p className="text-[10px] text-stone-450 mt-1 uppercase tracking-widest font-bold font-mono">Botol Eksklusif 50ml</p>
                    </div>
                    <div className="text-2xl font-bold text-amber-500 font-mono">Rp 500.000</div>
                    <div className="h-px bg-stone-800" />
                    <ul className="text-xs text-stone-300 space-y-2.5 font-light">
                      <li className="flex items-center gap-2">✓ <span className="font-semibold text-stone-200">Custom sesuai impian</span> cerita Anda</li>
                      <li className="flex items-center gap-2">✓ <span className="font-semibold text-amber-400">Tutup Botol Kayu Eksklusif</span></li>
                      <li className="flex items-center gap-2">✓ <span className="font-semibold text-amber-400">Label Plat Premium</span> Logam Kuningan</li>
                      <li className="flex items-center gap-2">✓ Konsentrasi Eau de Parfum</li>
                      <li className="flex items-center gap-2">🎁 Dapatkan <span className="text-green-400 font-bold font-mono">+60 Poin</span> langsung</li>
                    </ul>
                  </div>
                  
                  <button 
                    onClick={() => handleSelectCategoryAndBuild("standard")}
                    className="w-full bg-amber-500 text-stone-950 hover:bg-amber-400 py-2.5 rounded-xl text-xs font-extrabold transition mt-6 shadow-md shadow-amber-500/15 cursor-pointer"
                  >
                    Mulai Standard
                  </button>
                </div>

                {/* Gold / Premium Bespoke */}
                <div className="bg-stone-900/30 border border-stone-800 rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/10 transition-all duration-300 shadow-lg">
                  <div className="space-y-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-yellow-500/10 text-yellow-405 border border-yellow-500/20 text-[9px] font-bold tracking-wider uppercase block w-max font-mono">👑 Gold Level Access</span>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-stone-100">Premium Bespoke</h4>
                      <p className="text-[10px] text-stone-450 mt-1 uppercase tracking-widest font-bold font-mono">Flacon Kristal Mewah 50ml</p>
                    </div>
                    <div className="text-2xl font-bold text-amber-500 font-mono">Rp 1.000.000</div>
                    <div className="h-px bg-stone-800" />
                    <ul className="text-xs text-stone-300 space-y-2.5 font-light">
                      <li className="flex items-center gap-2">✓ <span className="font-semibold text-stone-200">Custom sesuai impian</span> cerita Anda</li>
                      <li className="flex items-center gap-2">✨ <span className="font-semibold text-yellow-400">Minyak Atsiri Alami Premium</span> (Private Vault)</li>
                      <li className="flex items-center gap-2">✓ Flacon kristal, dan box kayu premium</li>
                      <li className="flex items-center gap-2">✓ <span className="font-semibold text-yellow-400">Laser Grafir Nama</span> logam kuningan</li>
                      <li className="flex items-center gap-2">🔥 Dapatkan <span className="text-green-450 font-bold font-mono">+150 Poin</span> langsung</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => handleSelectCategoryAndBuild("premium")}
                    className="w-full bg-stone-800 hover:bg-stone-750 text-stone-200 py-2.5 rounded-xl text-xs font-bold transition mt-6 cursor-pointer"
                  >
                    Mulai Premium
                  </button>
                </div>

              </div>
            </div>

            {/* MATURE WORKSPACE SUMMARY */}
            <div className="bg-stone-900/60 rounded-3xl border border-stone-800 p-6 md:p-8 space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-amber-500 font-mono">Maturity Loyalty System</h4>
                  <h3 className="text-lg font-serif font-bold text-stone-100">Kumpulkan Poin, Klaim Kustomisasi Eksklusif Gratis</h3>
                  <p className="text-stone-400 text-xs font-light">Setiap pemesanan meningkatkan status keanggotaan Anda dengan booster pengganda poins murni.</p>
                </div>
                <button 
                  onClick={() => setActiveTab("loyalty")}
                  className="bg-stone-850 hover:bg-stone-800 text-stone-200 border border-stone-800 text-xs font-bold px-5 py-2.5 rounded-xl transition shrink-0 cursor-pointer shadow-md"
                >
                  Akses Loyalty Portal
                </button>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 text-xs font-light font-mono">
                <div className="bg-stone-950 p-4 rounded-xl border border-stone-850 space-y-1">
                  <span className="font-bold text-stone-300 block">🥉 Bronze Tier (0 - 1.499 Pts)</span>
                  <p className="text-stone-455 text-[10.5px] font-sans font-light">1 Poin per kelipatan Rp 10.000. Akses ke resep-resep komunitas.</p>
                </div>
                <div className="bg-stone-950 p-4 rounded-xl border border-amber-500/10 space-y-1">
                  <span className="font-bold text-amber-400 block">🥈 Silver Tier (1.500 - 5.999 Pts)</span>
                  <p className="text-stone-455 text-[10.5px] font-sans font-light">Membuka opsi kustomisasi botol standar & booster 1.2x Poin.</p>
                </div>
                <div className="bg-stone-950 p-4 rounded-xl border border-yellow-500/20 space-y-1">
                  <span className="font-bold text-yellow-405 block">👑 Gold Member (6.000+ Pts)</span>
                  <p className="text-stone-455 text-[10.5px] font-sans font-light">Membuka Private Vault alami (Oud India, Mysore Sandalwood) & promo super.</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 2: LAB GERNERATOR ================= */}
        {activeTab === "generator" && (
          <ScentLab 
            orders={orders}
            setOrders={setOrders}
            loyaltyUsers={loyaltyUsers}
            setLoyaltyUsers={setLoyaltyUsers}
            showToast={showToast}
            initialCategory={selectedCategory}
            onNavigateToTab={handleNavigateWithContext}
          />
        )}

        {/* ================= TAB 3: TRACER SCANNER STATUS ================= */}
        {activeTab === "tracking" && (
          <Tracking 
            orders={orders}
            searchOrderId={searchOrderId}
            setSearchOrderId={setSearchOrderId}
            showToast={showToast}
          />
        )}

        {/* ================= TAB 4: LOYALTI CLUB ================= */}
        {activeTab === "loyalty" && (
          <LoyaltyClub 
            loyaltyUsers={loyaltyUsers}
            setLoyaltyUsers={setLoyaltyUsers}
            showToast={showToast}
          />
        )}

        {/* ================= TAB 5: COMMUNITY DISCUSS FORUM ================= */}
        {activeTab === "forum" && (
          <CommunityForum 
            forumPosts={forumPosts}
            setForumPosts={setForumPosts}
            showToast={showToast}
          />
        )}

        {/* ================= TAB 6: OWNER ADMIN CONTROLS ================= */}
        {activeTab === "admin" && (
          <OwnerDashboard 
            orders={orders}
            setOrders={setOrders}
            loyaltyUsers={loyaltyUsers}
            setLoyaltyUsers={setLoyaltyUsers}
            showToast={showToast}
            onRequestDeleteConfirm={(id) => setDeleteConfirmOrderId(id)}
          />
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-stone-900 bg-stone-950 py-10 mt-16 text-center text-xs text-stone-550 space-y-2.5 font-light">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <p className="tracking-widest uppercase font-bold text-[9px] text-amber-500 font-mono">
              © 2026 HIMMEL EXTENDED. All Rights Reserved.
            </p>
          </div>
          <p className="text-[11px] text-stone-500">
            Sistem Bisnis Personal Bespoke Level Lab Kemewahan Terintegrasi Tanpa Biaya API Berbayar.
          </p>
        </div>
      </footer>

    </div>
  );
}
