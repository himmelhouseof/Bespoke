import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Crown, Search, Gift, Smartphone, Check, AlertCircle, Info, Award 
} from 'lucide-react';
import { LoyaltyUser } from '../types';

interface LoyaltyClubProps {
  loyaltyUsers: LoyaltyUser[];
  setLoyaltyUsers: React.Dispatch<React.SetStateAction<LoyaltyUser[]>>;
  showToast: (msg: string, type?: "success" | "error" | "info") => void;
}

export default function LoyaltyClub({ 
  loyaltyUsers, 
  setLoyaltyUsers, 
  showToast 
}: LoyaltyClubProps) {

  const [searchPhone, setSearchPhone] = useState("");
  const [activeUser, setActiveUser] = useState<LoyaltyUser | null>(null);
  const [loyaltyError, setLoyaltyError] = useState("");
  
  const [redeemedVoucher, setRedeemedVoucher] = useState<{
    code: string;
    rewardName: string;
    pointsUsed: number;
    phone: string;
    customerName: string;
  } | null>(null);

  const handleCheckLoyalty = (e: React.FormEvent) => {
    e.preventDefault();
    setLoyaltyError("");
    setRedeemedVoucher(null);
    setActiveUser(null);

    const query = searchPhone.trim();
    if (!query) {
      showToast("Mohon masukkan nomor WhatsApp terlebih dahulu.", "error");
      return;
    }

    const found = loyaltyUsers.find(u => u.phone === query);
    if (found) {
      setActiveUser(found);
      showToast("Status keanggotaan berhasil dimuat.", "success");
    } else {
      setLoyaltyError("Nomor WhatsApp belum terdaftar di database member kami.");
    }
  };

  const handleRedeem = (pointsRequired: number, rewardName: string) => {
    if (!activeUser) return;
    
    if (activeUser.points < pointsRequired) {
      showToast("Maaf, poin loyalitas Anda belum mencukupi untuk hadiah ini.", "error");
      return;
    }

    // Deduct points locally
    const updatedUsers = loyaltyUsers.map(u => {
      if (u.phone === activeUser.phone) {
        const nextPoints = u.points - pointsRequired;
        let tier = "Bronze Member (Basic Custom)";
        if (nextPoints >= 6000) {
          tier = "Gold Member (Premium Natural Access)";
        } else if (nextPoints >= 1500) {
          tier = "Silver Member (Standard Custom Plates)";
        }
        
        const updated = { ...u, points: nextPoints, tier };
        setActiveUser(updated); // Sync active state
        return updated;
      }
      return u;
    });

    setLoyaltyUsers(updatedUsers);

    const voucherCode = `HIM-REDEEM-${Math.floor(100000 + Math.random() * 900000)}`;
    setRedeemedVoucher({
      code: voucherCode,
      rewardName: rewardName,
      pointsUsed: pointsRequired,
      phone: activeUser.phone,
      customerName: activeUser.name
    });

    showToast("Voucher berhasil ditukarkan!", "success");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Info */}
      <div className="bg-stone-900/60 border border-stone-800 rounded-3xl p-6 md:p-8 shadow-xl">
        <div className="grid md:grid-cols-12 gap-8 items-center bg-gradient-to-r from-stone-905 to-stone-950">
          <div className="md:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] tracking-wider uppercase font-bold font-mono">
              ★ INDULGENCE PRIVILEGES
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-100 leading-snug">Himmel Luxury Loyalty Club</h3>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              Dapatkan bonus poin dari setiap pemesanan bespoke. Gunakan nomor WhatsApp terdaftar Anda untuk memeriksa saldo poin, melacak status tier, serta menukarkannya dengan kustomisasi eksklusif atau parfum gratis.
            </p>

            <form onSubmit={handleCheckLoyalty} className="flex gap-2 max-w-md">
              <input
                type="tel" 
                required
                placeholder="No. WhatsApp terdaftar (Contoh: 08123456789)"
                value={searchPhone}
                onChange={(e) => setSearchPhone(e.target.value)}
                className="flex-1 bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-xs transition duration-300 shadow-md shadow-amber-500/10 cursor-pointer text-nowrap"
              >
                Cek Keanggotaan
              </button>
            </form>

            {loyaltyError && (
              <div className="text-xs text-red-400 bg-red-500/5 p-3 rounded-xl border border-red-500/20 max-w-md flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loyaltyError}</span>
              </div>
            )}
          </div>

          <div className="md:col-span-5 bg-stone-950/80 p-5 rounded-2xl border border-stone-850 space-y-3 text-xs shadow-inner">
            <h4 className="font-bold text-amber-550 uppercase tracking-widest text-[9px] font-mono flex items-center gap-1.5 border-b border-stone-900 pb-2">
              <Info className="w-3.5 h-3.5 text-amber-500" /> Pengali Poin & Benefit Tier:
            </h4>
            <div className="space-y-2.5 font-light">
              <div className="flex justify-between border-b border-stone-900 pb-1.5">
                <span className="font-bold text-stone-400">🥉 Bronze Status</span>
                <span className="text-stone-400 font-mono text-[10px]">0 - 1.499 Pts (Standard Access)</span>
              </div>
              <div className="flex justify-between border-b border-stone-900 pb-1.5">
                <span className="font-bold text-amber-400 flex items-center gap-1">🥈 Silver Status</span>
                <span className="text-amber-400 font-mono text-[10px]">1.500 - 5.999 Pts (1.2x Boost)</span>
              </div>
              <div className="flex justify-between pb-0.5">
                <span className="font-bold text-yellow-500 flex items-center gap-1">👑 Gold Royalty</span>
                <span className="text-yellow-550 font-mono text-[10px]">6.000+ Pts (1.5x Boost & Vault)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Member Area */}
      {activeUser && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-stone-900 border border-amber-500/15 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl"
        >
          {/* Top Member Card header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-stone-850 pb-5 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/25 rounded-full flex items-center justify-center text-lg font-serif font-bold text-amber-400 shadow-inner">
                {activeUser.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-base font-bold text-stone-100">{activeUser.name}</h4>
                <p className="text-xs text-stone-450 font-mono font-light">WhatsApp: {activeUser.phone}</p>
              </div>
            </div>

            <div className="sm:text-right">
              <span className="text-[9px] uppercase tracking-widest font-bold text-stone-400 block font-mono">Tingkat Keanggotaan</span>
              <span className="inline-block mt-1 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-xs font-bold text-amber-400 shadow-sm flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" /> {activeUser.tier}
              </span>
            </div>
          </div>

          {/* Points Display */}
          <div className="bg-stone-950 p-6 rounded-2xl border border-stone-850 flex flex-col sm:flex-row justify-between items-center gap-5 shadow-inner">
            <div className="text-center sm:text-left">
              <span className="text-xs text-stone-450 font-light block">Saldo Poin Loyalitas Anda:</span>
              <span className="text-4xl font-extrabold text-amber-400 font-mono tracking-tight mt-1.5 block">
                {activeUser.points.toLocaleString('id-ID')} <span className="text-xs text-stone-450 font-light font-sans">Pnt</span>
              </span>
            </div>
            <p className="text-xs text-stone-400 max-w-sm leading-relaxed font-light text-center sm:text-left">
              Gunakan poin terdaftar untuk mengklaim salah satu reward kustomisasi atau wewangian murni dari private vault di bawah ini secara cuma-cuma.
            </p>
          </div>

          {/* Voucher success block inside view */}
          <AnimatePresence>
            {redeemedVoucher && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-stone-950 border border-emerald-500/25 p-5 rounded-2xl space-y-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-450 rounded-full flex items-center justify-center text-xl">
                    🎉
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">Penukaran Poin Sukses!</h4>
                    <p className="text-[10px] text-stone-450 font-light">Gunakan Voucher Code di bawah kemudian hubungi admin via Whatsapp.</p>
                  </div>
                </div>

                <div className="bg-stone-900 rounded-xl p-4 border border-stone-800 text-center space-y-2">
                  <span className="text-[9px] text-stone-450 block uppercase tracking-widest font-bold font-mono">KODE VOUCHER HADIAH</span>
                  <span className="text-xl font-mono font-extrabold text-amber-450 tracking-wider bg-stone-950 px-5 py-1.5 rounded-lg inline-block border border-stone-800 select-all shadow-inner">
                    {redeemedVoucher.code}
                  </span>
                  <span className="text-[9px] text-stone-500 block">Hubungi Admin di bawah untuk pemrosesan kiriman.</span>
                </div>

                <div className="bg-stone-900/60 p-3.5 rounded-xl border border-stone-800 text-xs font-light space-y-1.5">
                  <div className="flex justify-between"><span className="text-stone-450">Reward Ditukar:</span> <span className="font-semibold text-stone-205">{redeemedVoucher.rewardName}</span></div>
                  <div className="flex justify-between"><span className="text-stone-450">Poin Terdebet:</span> <span className="font-semibold text-red-400 italic">-{redeemedVoucher.pointsUsed} Poin</span></div>
                  <div className="flex justify-between"><span className="text-stone-450">Pemilik Member / No WA:</span> <span className="font-semibold text-stone-205">{redeemedVoucher.phone}</span></div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href={`https://wa.me/628123456789?text=Halo%20Admin%20Himmel%20Extended!%20Saya%20baru%20saja%20melakukan%20Redeem%20Poin%20di%20website.%0A%0A-%20*Nama%20Member*:%20${redeemedVoucher.customerName}%0A-%20*No%20WhatsApp*:%20${redeemedVoucher.phone}%0A-%20*Reward%20Ditukar*:%20${redeemedVoucher.rewardName}%0A-%20*Kode%20Voucher*:%20${redeemedVoucher.code}%0A%0AMohon%20bantuannya%20untuk%20verifikasi%20dan%20memproses%20pengiriman%20reward%20saya.%20Terima%20kasih!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-650 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs transition duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 cursor-pointer"
                  >
                    <Smartphone className="w-4.5 h-4.5 shrink-0" />
                    Klaim Gratis via WhatsApp
                  </a>
                  <button
                    onClick={() => setRedeemedVoucher(null)}
                    className="bg-stone-850 hover:bg-stone-800 text-stone-300 px-5 py-2.5 rounded-xl text-xs transition font-semibold cursor-pointer"
                  >
                    Tutup Notifikasi
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* EXCHANGE CATALOG */}
          <div className="space-y-4">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-amber-500 font-mono flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-amber-500" /> Katalog Voucher Hadiah Eksklusif:
            </h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Himmel 30% discount */}
              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-850 flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300 shadow-md">
                <div className="space-y-2">
                  <span className="text-[8px] text-stone-450 uppercase tracking-widest font-bold font-mono block">Signature Series</span>
                  <h6 className="text-sm font-bold text-amber-400">Voucher Diskon Produk Himmel 30%</h6>
                  <p className="text-[10.5px] text-stone-450 font-light leading-relaxed">Diskon 30% all-item untuk pembelian reed diffuser premium atau botol body wash series.</p>
                </div>
                <div className="pt-4 mt-4 border-t border-stone-900 flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-500 font-mono">400 Poin</span>
                  <button
                    onClick={() => handleRedeem(400, "Voucher Potongan 30% Rekomendasi Reed Diffuser & Body Care Series")}
                    disabled={activeUser.points < 400}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase transition cursor-pointer ${
                      activeUser.points >= 400
                        ? "bg-amber-500 text-stone-950 hover:bg-amber-400"
                        : "bg-stone-900 text-stone-600 cursor-not-allowed"
                    }`}
                  >
                    Tukar
                  </button>
                </div>
              </div>

              {/* Free Basic Bespoke */}
              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-850 flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300 shadow-md">
                <div className="space-y-2">
                  <span className="text-[8px] text-stone-450 uppercase tracking-widest font-bold font-mono block">Bronze Reward</span>
                  <h6 className="text-sm font-bold text-stone-105">Gratis Basic Bespoke (30ml)</h6>
                  <p className="text-[10.5px] text-stone-450 font-light leading-relaxed">Pesan gratis 1 parfum kustom basic 30ml menggunakan botol sleek andal harian.</p>
                </div>
                <div className="pt-4 mt-4 border-t border-stone-900 flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-500 font-mono">1.500 Poin</span>
                  <button
                    onClick={() => handleRedeem(1500, "Voucher Gratis 1 Botol Basic Bespoke (30ml)")}
                    disabled={activeUser.points < 1500}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase transition cursor-pointer ${
                      activeUser.points >= 1500
                        ? "bg-amber-500 text-stone-950 hover:bg-amber-400"
                        : "bg-stone-900 text-stone-600 cursor-not-allowed"
                    }`}
                  >
                    Tukar
                  </button>
                </div>
              </div>

              {/* Free Standard Bespoke */}
              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-850 flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300 shadow-md">
                <div className="space-y-2">
                  <span className="text-[8px] text-amber-505 uppercase tracking-widest font-bold font-mono block">Silver Reward</span>
                  <h6 className="text-sm font-bold text-stone-105">Gratis Standard Bespoke (50ml)</h6>
                  <p className="text-[10.5px] text-stone-450 font-light leading-relaxed">Pesan gratis 1 botol kaca mewah 50ml lengkap dengan kustom tutup kayu.</p>
                </div>
                <div className="pt-4 mt-4 border-t border-stone-900 flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-500 font-mono">6.000 Poin</span>
                  <button
                    onClick={() => handleRedeem(6000, "Voucher Gratis 1 Botol Standard Bespoke (50ml)")}
                    disabled={activeUser.points < 6000}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase transition cursor-pointer ${
                      activeUser.points >= 6000
                        ? "bg-amber-500 text-stone-950 hover:bg-amber-400"
                        : "bg-stone-900 text-stone-600 cursor-not-allowed"
                    }`}
                  >
                    Tukar
                  </button>
                </div>
              </div>

              {/* Free Premium Bespoke */}
              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-850 flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300 shadow-md">
                <div className="space-y-2">
                  <span className="text-[8px] text-yellow-505 uppercase tracking-widest font-bold font-mono block">Gold Reward</span>
                  <h6 className="text-sm font-bold text-stone-105">Gratis Premium Bespoke (50ml)</h6>
                  <p className="text-[10.5px] text-stone-450 font-light leading-relaxed">Gratis flacon kristal 50ml dengan box kayu premium, laser grafir nama, & material super langka.</p>
                </div>
                <div className="pt-4 mt-4 border-t border-stone-900 flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-500 font-mono">10.000 Poin</span>
                  <button
                    onClick={() => handleRedeem(10000, "Voucher Gratis 1 Botol Premium Bespoke (50ml)")}
                    disabled={activeUser.points < 10000}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase transition cursor-pointer ${
                      activeUser.points >= 10000
                        ? "bg-amber-500 text-stone-950 hover:bg-amber-400"
                        : "bg-stone-900 text-stone-600 cursor-not-allowed"
                    }`}
                  >
                    Tukar
                  </button>
                </div>
              </div>

            </div>
          </div>

        </motion.div>
      )}
    </div>
  );
}
