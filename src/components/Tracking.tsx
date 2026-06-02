import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, ClipboardList, Beaker, Hourglass, Box, Truck, Check, AlertCircle, Calendar, Grid 
} from 'lucide-react';
import { Order } from '../types';

interface TrackingProps {
  orders: Order[];
  searchOrderId: string;
  setSearchOrderId: (id: string) => void;
  showToast: (msg: string, type?: "success" | "error" | "info") => void;
}

export default function Tracking({ 
  orders, 
  searchOrderId, 
  setSearchOrderId, 
  showToast 
}: TrackingProps) {
  
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [trackError, setTrackError] = useState("");

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError("");
    setTrackedOrder(null);

    const matchId = searchOrderId.trim().toUpperCase();
    if (!matchId) {
      showToast("Mohon masukkan No. Pesanan terlebih dahulu.", "error");
      return;
    }

    const found = orders.find(o => o.id.toUpperCase() === matchId);
    if (found) {
      setTrackedOrder(found);
      showToast("Data status pengerjaan berhasil dimuat.", "success");
    } else {
      setTrackError("Nomor order tidak terdaftar. Format benar contoh: HIM-9821");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      {/* Search Bar Block */}
      <div className="bg-stone-900/60 border border-stone-800 rounded-3xl p-6 md:p-8 text-center space-y-5 shadow-xl">
        <div className="space-y-1">
          <h3 className="text-xl font-serif font-bold text-stone-100 flex items-center justify-center gap-2">
            <Search className="w-5 h-5 text-amber-500" /> Lacak Pembuatan Bespoke Anda
          </h3>
          <p className="text-xs text-stone-450 font-light max-w-md mx-auto">
            Masukkan No. Pesanan Anda (misal: <span className="font-mono text-amber-400 font-semibold text-[10px]">HIM-9821</span>) untuk memantau detail pengerjaan & masa pematangan aroma secara live.
          </p>
        </div>

        <form onSubmit={handleTrackOrder} className="flex gap-2 max-w-md mx-auto">
          <input
            type="text" 
            required
            placeholder="Masukkan No. Pesanan (Contoh: HIM-9821)"
            value={searchOrderId}
            onChange={(e) => setSearchOrderId(e.target.value)}
            className="flex-1 bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-xs text-stone-200 uppercase font-mono tracking-wider focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs transition duration-300 shadow-md shadow-amber-500/10 cursor-pointer shrink-0"
          >
            Lacak
          </button>
        </form>

        {trackError && (
          <div className="text-xs text-red-400 bg-red-500/5 p-3 rounded-xl border border-red-500/25 max-w-md mx-auto flex items-center gap-2 justify-center">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{trackError}</span>
          </div>
        )}
      </div>

      {/* Render Track Result with Interactive Timeline */}
      {trackedOrder && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-stone-900 border border-stone-850 rounded-3xl p-6 md:p-8 space-y-8 shadow-2xl"
        >
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row justify-between border-b border-stone-800 pb-5 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-stone-450 uppercase tracking-widest font-bold text-[9px] font-mono">ID PESANAN</span>
              <h4 className="text-lg font-bold text-amber-400 font-mono tracking-wide">{trackedOrder.id}</h4>
              <p className="text-stone-200 font-light mt-1">Nama Parfum: <span className="font-bold text-amber-500 font-serif">"{trackedOrder.perfumeName}"</span></p>
              <p className="text-stone-300 font-light">Atas Nama Pelanggan: <span className="font-semibold text-stone-100">{trackedOrder.customerName}</span></p>
            </div>
            <div className="sm:text-right space-y-1">
              <span className="text-stone-450 uppercase tracking-widest font-bold text-[9px] font-mono block">Kategori Pembuatan</span>
              <span className="font-bold text-stone-200 block text-xs mt-0.5">{trackedOrder.category}</span>
              <span className="text-stone-500 block text-[10px] mt-0.5 flex sm:justify-end items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Dipesan: {trackedOrder.createdAt}
              </span>
            </div>
          </div>

          {/* timeline progress bar */}
          <div className="space-y-4">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-amber-500 font-mono flex items-center gap-1">
              <Grid className="w-3 h-3 text-amber-400" /> Tahapan Pembuatan & Maturasi Lab:
            </h5>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 relative">
              {[
                { statusId: "Pesanan", label: "Antrean Masuk", desc: "Urai cerita & resep", icon: <ClipboardList className="w-5 h-5" /> },
                { statusId: "Formulasi", label: "Formulasi Lab", desc: "Pencampuran esens", icon: <Beaker className="w-5 h-5" /> },
                { statusId: "Curing", label: "Masa Curing", desc: "Maturasi aroma murni", icon: <Hourglass className="w-5 h-5" /> },
                { statusId: "Siap Kirim", label: "Pembotolan", desc: "Laser nama & packing", icon: <Box className="w-5 h-5" /> },
                { statusId: "Selesai", label: "Selesai / Kirim", desc: "Diserahkan kurir", icon: <Truck className="w-5 h-5" /> }
              ].map((step) => {
                const list = ["Pesanan", "Formulasi", "Curing", "Siap Kirim", "Selesai"];
                const currentIdx = list.indexOf(trackedOrder.status);
                const stepIdx = list.indexOf(step.statusId);
                const isCompleted = stepIdx <= currentIdx;
                const isCurrent = step.statusId === trackedOrder.status;

                return (
                  <div
                    key={step.statusId}
                    className={`p-3.5 rounded-2xl border flex flex-col justify-between h-28 transition-all duration-350 ${
                      isCurrent
                        ? "bg-amber-500/10 border-amber-500 ring-1 ring-amber-500/10 shadow-lg shadow-amber-500/5"
                        : isCompleted
                          ? "bg-stone-950/80 border-stone-850 text-stone-400"
                          : "bg-stone-950/20 border-stone-900/60 text-stone-650"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className={isCurrent ? "text-amber-450 animate-pulse" : isCompleted ? "text-stone-300" : "text-stone-600"}>
                        {step.icon}
                      </div>
                      
                      {isCompleted && !isCurrent && (
                        <span className="w-4.5 h-4.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/30 text-[9px] flex items-center justify-center font-bold">
                          ✓
                        </span>
                      )}
                      
                      {isCurrent && (
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-0.5">
                      <span className={`text-[11px] font-bold block ${isCurrent ? 'text-amber-400' : isCompleted ? 'text-stone-200' : 'text-stone-500'}`}>
                        {step.label}
                      </span>
                      <span className="text-[8px] text-stone-450 block leading-tight font-light truncate">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details Formulas & Scent Story */}
          <div className="p-5 bg-stone-950 rounded-2xl border border-stone-850 space-y-4 text-xs font-light shadow-inner">
            <h5 className="font-bold text-amber-500 uppercase tracking-widest font-mono text-[9px] border-b border-stone-900 pb-2">
              Scent Lab Formula Specifications:
            </h5>

            <div className="grid sm:grid-cols-2 gap-6 leading-relaxed">
              <div className="space-y-2.5">
                <span className="font-bold text-stone-300 block text-[10px] uppercase font-mono">Formula Terdaftar:</span>
                <ul className="space-y-2 text-[11px] font-mono font-light text-stone-300">
                  <li className="flex justify-between border-b border-stone-900 pb-1.5">
                    <span className="text-emerald-400">Top Note:</span> 
                    <span className="text-right text-stone-200 font-sans max-w-[180px] break-words">{trackedOrder.formula.top}</span>
                  </li>
                  <li className="flex justify-between border-b border-stone-900 pb-1.5">
                    <span className="text-purple-400">Middle Note:</span> 
                    <span className="text-right text-stone-200 font-sans max-w-[180px] break-words">{trackedOrder.formula.middle}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-amber-450">Base Note:</span> 
                    <span className="text-right text-stone-200 font-sans max-w-[180px] break-words">{trackedOrder.formula.base}</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <div>
                  <span className="font-bold text-stone-300 block text-[10px] uppercase font-mono">Grafir Laser Logam Emas (Premium Only):</span>
                  <p className="text-amber-400 font-serif font-bold italic text-[13px] block mt-1">
                    {trackedOrder.plateText && trackedOrder.plateText !== "N/A" ? `"${trackedOrder.plateText}"` : "N/A (Tersedia khusus untuk paket Premium Bespoke)"}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-stone-400 block text-[10px] uppercase font-mono">Memori Scent Story:</span>
                  <p className="text-stone-400 text-[11px] italic mt-1 leading-relaxed font-light line-clamp-3">
                    "{trackedOrder.scentStory}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
