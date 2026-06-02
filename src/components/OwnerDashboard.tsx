import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Settings, Trash2, Plus, Minus, Search, ShieldCheck, Check, 
  Layers, Users, Calendar, AlertTriangle, FileSpreadsheet, KeyRound 
} from 'lucide-react';
import { Order, LoyaltyUser } from '../types';

interface OwnerDashboardProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  loyaltyUsers: LoyaltyUser[];
  setLoyaltyUsers: React.Dispatch<React.SetStateAction<LoyaltyUser[]>>;
  showToast: (msg: string, type?: "success" | "error" | "info") => void;
  onRequestDeleteConfirm: (orderId: string) => void;
}

export default function OwnerDashboard({
  orders,
  setOrders,
  loyaltyUsers,
  setLoyaltyUsers,
  showToast,
  onRequestDeleteConfirm
}: OwnerDashboardProps) {

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [adminSearchTerm, setAdminSearchTerm] = useState("");
  const [editStatus, setEditStatus] = useState("");

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "himmel123") {
      setIsAdminAuthenticated(true);
      setPasswordError("");
      setPasswordInput("");
      showToast("Akses administrator berhasil!", "success");
    } else {
      setPasswordError("Kata sandi salah. Silakan coba kembali.");
      showToast("Autentikasi gagal!", "error");
    }
  };

  const handleUpdateStatus = (orderId: string, status: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    
    // update current selected representation
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, status } : null);
    }
    showToast(`Status pengerjaan order ${orderId} berhasil diperbarui!`, "success");
  };

  const handleAdjustPoints = (phone: string, amount: number) => {
    setLoyaltyUsers(prev => prev.map(u => {
      if (u.phone === phone) {
        const nextPoints = Math.max(0, u.points + amount);
        let tier = "Bronze Member (Basic Custom)";
        if (nextPoints >= 6050) {
          tier = "Gold Member (Premium Natural Access)";
        } else if (nextPoints >= 1500) {
          tier = "Silver Member (Standard Custom Plates)";
        }
        return { ...u, points: nextPoints, tier };
      }
      return u;
    }));

    showToast(`Poin pelanggan berhasil dimodifikasi (${amount > 0 ? '+' : ''}${amount} Poin)`, "success");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* SECURE GATE CHECK */}
      {!isAdminAuthenticated ? (
        <div className="max-w-md mx-auto bg-stone-900 border border-stone-850 p-8 rounded-3xl space-y-6 shadow-2xl text-center my-12">
          <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/25 rounded-full flex items-center justify-center mx-auto text-amber-500">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-serif font-bold text-stone-100">Akses Terbatas Owner</h3>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Masukkan kata sandi kontroler untuk mengelola spesifikasi resep, tahapan curing, dan daftar poin keanggotaan.
            </p>
          </div>
          
          <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs">
            <div className="space-y-2">
              <div className="relative">
                <input
                  type="password"
                  placeholder="Kata Sandi Administrator"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-xs text-stone-200 text-center focus:outline-none focus:border-amber-500 font-mono tracking-widest"
                />
                <KeyRound className="w-4 h-4 text-stone-700 absolute right-4 top-3.5 pointer-events-none" />
              </div>
              <span className="text-[10px] text-stone-500 block font-light">
                Petunjuk Pengesahan: Kata sandi adalah <span className="font-mono text-amber-400 font-bold">himmel123</span>
              </span>
            </div>
            
            {passwordError && (
              <div className="text-[11px] text-red-400 font-light bg-red-500/5 p-2.5 rounded-lg border border-red-500/20 flex items-center gap-1.5 justify-center">
                <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}
            
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold py-3 rounded-xl transition duration-300 tracking-wider text-xs uppercase cursor-pointer"
            >
              Buka Dasbor
            </button>
          </form>
        </div>
      ) : (
        <>
          {/* HEADER DASHBOARD BANNER */}
          <div className="bg-stone-900 border border-amber-500/20 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl relative overflow-hidden">
            <div className="space-y-1">
              <h3 className="text-xl font-serif font-bold text-stone-100 flex items-center gap-2">
                <Settings className="w-5 h-5 text-amber-505" /> Dasbor Owner & Perfumer Lab
              </h3>
              <p className="text-xs text-stone-400 font-light">Perbarui timeline maturasi parfum kustom, kustom ulasan grafir laser, serta data point membership.</p>
            </div>

            <div className="flex gap-3 text-xs items-center flex-wrap shrink-0 z-10">
              <button
                onClick={() => {
                  setIsAdminAuthenticated(false);
                  setPasswordInput("");
                  showToast("Sesi administrator dikunci kembali.", "info");
                }}
                className="px-4 py-2 bg-stone-800 hover:bg-stone-750 text-stone-300 border border-stone-750 rounded-xl text-xs transition duration-300 flex items-center gap-1.5 font-bold cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" /> Kunci Sesi
              </button>
              
              <div className="bg-stone-950 border border-stone-800 px-4 py-2 rounded-xl text-center">
                <span className="text-stone-450 block font-light text-[9px] font-mono leading-none">PROYEK AKTIF</span>
                <span className="text-base font-bold text-amber-400 font-mono mt-1 block leading-none">{orders.length}</span>
              </div>
              <div className="bg-stone-950 border border-stone-800 px-4 py-2 rounded-xl text-center">
                <span className="text-stone-450 block font-light text-[9px] font-mono leading-none">EXCL MEMBERS</span>
                <span className="text-base font-bold text-amber-500 font-mono mt-1 block leading-none">{loyaltyUsers.length}</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            
            {/* LEFT: queue orders list */}
            <div className="lg:col-span-7 bg-stone-900/60 border border-stone-800 rounded-3xl p-5 space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500 font-mono flex items-center gap-1">
                  <Layers className="w-4 h-4 text-amber-500" /> Antrean Produksi Fragrance
                </h4>
                <div className="relative w-full sm:w-48">
                  <input
                    type="text" 
                    placeholder="ID / Nama pemesan..."
                    value={adminSearchTerm}
                    onChange={(e) => setAdminSearchTerm(e.target.value)}
                    className="bg-stone-950 border border-stone-800 rounded-xl px-3 py-1.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500 w-full font-sans"
                  />
                </div>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[480px] pr-2 scrollbar-thin">
                {orders
                  .filter(o => 
                    o.customerName.toLowerCase().includes(adminSearchTerm.toLowerCase()) ||
                    o.id.toLowerCase().includes(adminSearchTerm.toLowerCase()) ||
                    o.perfumeName.toLowerCase().includes(adminSearchTerm.toLowerCase())
                  )
                  .map(order => (
                    <div
                      key={order.id}
                      onClick={() => {
                        setSelectedOrder(order);
                        setEditStatus(order.status);
                      }}
                      className={`p-4 rounded-xl border transition cursor-pointer flex justify-between items-center ${
                        selectedOrder && selectedOrder.id === order.id
                          ? "bg-stone-800/80 border-amber-505"
                          : "bg-stone-950/80 border-stone-850 hover:border-stone-750"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-amber-400">{order.id}</span>
                          <span className="text-[9px] text-stone-500 font-mono">{order.createdAt}</span>
                        </div>
                        <div className="text-xs font-bold text-stone-200">{order.customerName} - <span className="text-amber-500 font-serif">"{order.perfumeName}"</span></div>
                        <div className="text-[10px] text-stone-400 font-light">{order.category}</div>
                      </div>

                      <div className="text-right space-y-1.5">
                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider block inline-block ${
                          order.status === "Pesanan" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                          order.status === "Formulasi" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" :
                          order.status === "Curing" ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                          order.status === "Siap Kirim" ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                          "bg-stone-800 text-stone-450 border border-stone-700/50"
                        }`}>
                          {order.status}
                        </span>
                        <span className="text-[10px] text-stone-400 block font-mono">Rp {order.price.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* RIGHT: Selected workspace and manager controllers */}
            <div className="lg:col-span-5">
              {selectedOrder ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-stone-900 border border-stone-800 rounded-3xl p-5 space-y-4 shadow-xl"
                >
                  <div className="flex justify-between items-start border-b border-stone-800 pb-3">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-amber-500 font-mono block">WORKSPACE KONTROL</span>
                      <h4 className="text-base font-bold text-stone-100">{selectedOrder.id} - <span className="text-amber-500 font-serif">"{selectedOrder.perfumeName}"</span></h4>
                      <span className="text-[11px] text-stone-400">Pemesan: {selectedOrder.customerName} • {selectedOrder.phone}</span>
                    </div>
                    
                    <button 
                      onClick={() => onRequestDeleteConfirm(selectedOrder.id)} 
                      className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-stone-950 transition text-xs shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* UPDATE STATUS FORM */}
                  <div className="space-y-2 bg-stone-950 p-3.5 rounded-xl border border-stone-850 text-xs shadow-inner">
                    <label className="font-bold text-stone-450 block uppercase tracking-wider text-[9px] font-mono">Ubah Progress Pematangan Aroma</label>
                    <div className="flex gap-2">
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                        className="flex-1 bg-stone-900 border border-stone-800 rounded-lg px-2.5 py-1.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                      >
                        <option value="Pesanan">1. Antrean Baru Masuk</option>
                        <option value="Formulasi">2. Sedang Formulasi Lab</option>
                        <option value="Curing">3. Proses Curing (Maturasi)</option>
                        <option value="Siap Kirim">4. Pembotolan & Laser Engraving</option>
                        <option value="Selesai">5. Selesai / Dikirim</option>
                      </select>
                      <button
                        onClick={() => handleUpdateStatus(selectedOrder.id, editStatus)}
                        className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-3 py-1.5 rounded-lg text-xs transition cursor-pointer font-sans"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>

                  {/* DISPLAY INGREDIENTS */}
                  <div className="space-y-2 text-xs font-light">
                    <span className="font-bold text-stone-300 block font-mono text-[9px] uppercase tracking-wider">Isi Formula Resep:</span>
                    <div className="bg-stone-950 p-3 rounded-xl border border-stone-850 font-mono text-[10.5px] space-y-1 shadow-sm">
                      <div className="flex justify-between"><span className="text-emerald-450 font-bold">Top:</span> <span className="text-stone-300">{selectedOrder.formula.top}</span></div>
                      <div className="flex justify-between"><span className="text-purple-400 font-bold">Middle:</span> <span className="text-stone-300">{selectedOrder.formula.middle}</span></div>
                      <div className="flex justify-between"><span className="text-amber-400 font-bold">Base:</span> <span className="text-stone-300">{selectedOrder.formula.base}</span></div>
                    </div>
                  </div>

                  {/* LASER CUT TEXT */}
                  <div className="space-y-1.5 text-xs">
                    <span className="font-bold text-stone-300 block font-mono text-[9px] uppercase tracking-wider">Teks Laser Grafir Plat Logam (Premium Only):</span>
                    <div className="bg-stone-950 p-3 rounded-xl border border-amber-500/15 text-amber-400 font-serif font-bold italic text-sm text-center shadow-inner">
                      {selectedOrder.plateText && selectedOrder.plateText !== "N/A" ? `"${selectedOrder.plateText}"` : "N/A - Paket Bronze/Silver"}
                    </div>
                  </div>

                  {/* STORY DETAIL */}
                  <div className="space-y-1.5 text-xs font-light">
                    <span className="font-bold text-stone-300 block font-mono text-[9px] uppercase tracking-wider">Cerita Ingatan Memori Pelanggan:</span>
                    <p className="bg-stone-950 p-3.5 rounded-xl border border-stone-850 text-stone-400 italic leading-relaxed text-[11px] max-h-24 overflow-y-auto">
                      "{selectedOrder.scentStory}"
                    </p>
                  </div>

                  <div className="h-px bg-stone-850" />

                  {/* RE-CALCULATE LOYALTY USERS POINTS */}
                  <div className="bg-stone-950 p-4 rounded-xl border border-stone-850 space-y-3 text-xs shadow-inner">
                    <div>
                      <span className="font-bold text-amber-500 block uppercase tracking-wider text-[9px] font-mono flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-500" /> Alokasi Poin Loyalti Pembeli:
                      </span>
                      <span className="text-[10px] text-stone-500 font-mono font-light">WA Member: {selectedOrder.phone}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-stone-300">
                        Poin: <span className="font-bold text-amber-400 font-mono text-[13px]">
                          {(loyaltyUsers.find(u => u.phone === selectedOrder.phone)?.points || 0).toLocaleString('id-ID')}
                        </span> Pts
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => handleAdjustPoints(selectedOrder.phone, 500)}
                          className="bg-stone-900 border border-stone-800 text-stone-300 hover:text-amber-400 px-2.5 py-1 rounded-lg font-bold text-[9px] font-mono transition cursor-pointer inline-flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> 500 Pts
                        </button>
                        <button
                          onClick={() => handleAdjustPoints(selectedOrder.phone, -500)}
                          className="bg-stone-900 border border-stone-800 text-stone-300 hover:text-red-400 px-2.5 py-1 rounded-lg font-bold text-[9px] font-mono transition cursor-pointer inline-flex items-center gap-1"
                        >
                          <Minus className="w-3 h-3" /> 500 Pts
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-stone-900/40 border border-stone-850 rounded-3xl p-8 text-center space-y-2 shadow-inner">
                  <div className="w-12 h-12 rounded-full bg-stone-950 border border-stone-850 flex items-center justify-center mx-auto text-amber-500">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h5 className="text-xs font-bold text-stone-300">Workspace Terkunci</h5>
                  <p className="text-[10.5px] text-stone-450 max-w-xs mx-auto leading-relaxed font-light">
                    Pilih salah satu antrean pengerjaan di sebelah kiri untuk melihat resep formula, mengedit status curing, atau menambah poin loyalitas secara instan.
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
