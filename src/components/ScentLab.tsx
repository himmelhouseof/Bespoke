import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, FlaskConical, CircleAlert, ChevronRight, Check, Send, Smartphone, HelpCircle, 
  Leaf, Trees, Quote, CreditCard, Flame 
} from 'lucide-react';
import { Order, LoyaltyUser, Formula } from '../types';

interface ScentLabProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  loyaltyUsers: LoyaltyUser[];
  setLoyaltyUsers: React.Dispatch<React.SetStateAction<LoyaltyUser[]>>;
  showToast: (msg: string, type?: "success" | "error" | "info") => void;
  initialCategory: string;
  onNavigateToTab: (tabId: string, prefileOrderId?: string) => void;
}

export default function ScentLab({ 
  orders, 
  setOrders, 
  loyaltyUsers, 
  setLoyaltyUsers, 
  showToast,
  initialCategory,
  onNavigateToTab
}: ScentLabProps) {
  
  const [builderMode, setBuilderMode] = useState<"manual" | "quiz">("manual");
  const [orderCategory, setOrderCategory] = useState<string>(initialCategory || "standard");
  const [quizStep, setQuizStep] = useState<number>(1);
  const [quizAnswers, setQuizAnswers] = useState({
    vibes: "",
    scentFamily: "",
    strength: ""
  });

  // Input states
  const [perfumeName, setPerfumeName] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [engravingText, setEngravingText] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");

  const [scentStoryText, setScentStoryText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectedNotes, setDetectedNotes] = useState<Formula>({
    top: "Sedang menganalisis cerita Anda...",
    middle: "Tulis suasana parfum di bawah...",
    base: "Minyak atsiri akan disesuaikan..."
  });

  const [orderSuccess, setOrderSuccess] = useState<any | null>(null);

  // Auto-analysis logic for user story
  useEffect(() => {
    if (!scentStoryText.trim()) {
      setDetectedNotes({
        top: "Tuliskan cerita Anda untuk memulai...",
        middle: "Ketik kata kunci seperti 'hujan', 'mawar', 'kopi', dsb.",
        base: "Bahan murni natural/standard akan disinkronkan otomatis."
      });
      return;
    }

    setIsAnalyzing(true);
    const timer = setTimeout(() => {
      const text = scentStoryText.toLowerCase();
      let top = "Wild Sicilian Grapefruit & Sage Accord";
      let middle = "Fresh Lavender & White Jasmine Bouquet";
      let base = "Warm Mysore Sandalwood & Clean Musk";

      if (text.includes("hujan") || text.includes("gerimis") || text.includes("petrichor") || text.includes("pantai")) {
        top = "Wet Rainwater Accord, Ozone & Green Bergamot";
      } else if (text.includes("pagi") || text.includes("segar") || text.includes("teh") || text.includes("citrus")) {
        top = "Siberian Bergamot, Green Tea Leaves & Mint Blossom";
      } else if (text.includes("manis") || text.includes("buah") || text.includes("ceria")) {
        top = "Sweet Mandarin Fruit, Red Pear & Peach Nectar";
      }

      if (text.includes("bunga") || text.includes("mawar") || text.includes("rose") || text.includes("romantis")) {
        middle = orderCategory === "premium" 
          ? "Vintage French Rose de Mai Absolute (Premium Natural)" 
          : "Fresh Damask Rose & Orchid Infusion";
      } else if (text.includes("kopi") || text.includes("cokelat") || text.includes("hutan") || text.includes("kayu")) {
        middle = "Roasted Arabica Beans, Cacao Shells & Cinnamon Spices";
      } else if (text.includes("tenang") || text.includes("santai") || text.includes("melati") || text.includes("jasmine")) {
        middle = "Ethereal Jasmine Sambac & Soft French Lavender";
      }

      if (text.includes("mewah") || text.includes("amber") || text.includes("oud") || text.includes("malam")) {
        base = orderCategory === "premium"
          ? "Imperial Grey Ambergris & Aged Assam Oud (Premium Natural)"
          : "Smoky Patchouli, Benzoin Resin & Dark Amber";
      } else if (text.includes("manis") || text.includes("vanila") || text.includes("vanilla") || text.includes("hangat")) {
        base = "Bourbon Vanilla pod, Milky Accord & Creamy Sandalwood";
      } else if (text.includes("tanah") || text.includes("cedar") || text.includes("oakmoss")) {
        base = orderCategory === "premium"
          ? "Himalayan Cedarwood oil & Vetiver Absolute (Premium Natural)"
          : "Siberian Pine Wood & Ground Vetiver";
      }

      if (orderCategory === "premium") {
        if (!top.includes("Natural")) top += " (Premium Natural)";
        if (!middle.includes("Natural")) middle += " (Premium Natural)";
        if (!base.includes("Natural")) base += " (Premium Natural)";
      }

      setDetectedNotes({ top, middle, base });
      setIsAnalyzing(false);
    }, 350);

    return () => clearTimeout(timer);
  }, [scentStoryText, orderCategory]);

  const getQuizRecommendation = () => {
    const { vibes, scentFamily } = quizAnswers;
    let name = "Himmel Signature Blend";
    let desc = "Paduan aroma klasik yang seimbang, mengutamakan kehangatan dan kelembutan transisi.";
    let formula = { 
      top: "Bergamot & Green Tea Leaves", 
      middle: "French Jasmine & Lavender", 
      base: "Mysore Sandalwood & Clean Musk" 
    };

    if (vibes === "Kasual/Segar") {
      name = "Riviera Forest Oasis";
      desc = "Campuran herba hijau yang sangat bersih, membangkitkan fokus dan kesegaran udara lepas pantai.";
      formula = { 
        top: "Siberian Bergamot & Lemon (35%)", 
        middle: "Japanese Matcha Green Tea & Sage (35%)", 
        base: "Cedarwood & Vetiver Root (30%)" 
      };
    } else if (vibes === "Elegan/Formal" && scentFamily === "Woody (Kayu)") {
      name = "Grand Wood Sovereign";
      desc = "Keindahan aroma kayu purba yang bersahabat namun sangat berwibawa tinggi, sempurna untuk malam formal.";
      formula = { 
        top: "Spiced Cardamom & Grapefruit (30%)", 
        middle: "Guaiacwood & Cypress Resin (30%)", 
        base: "Aged Cedarwood & Dark Amber (40%)" 
      };
    } else if (vibes === "Romantis/Manis") {
      name = "Nectar of Rose & Amber";
      desc = "Sangat memikat, romantis, manis beludru mawar prancis yang berpadu dengan hangatnya bumbu timur.";
      formula = { 
        top: "Sweet Peach & Mandarin (25%)", 
        middle: "Damask Rose & Royal Violet (45%)", 
        base: "Bourbon Vanilla & Amber Accord (30%)" 
      };
    }

    if (orderCategory === "premium") {
      formula.top += " (Premium Natural)";
      formula.middle += " (Premium Natural)";
      formula.base += " (Premium Natural)";
    }

    return { name, desc, formula };
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerPhone || !perfumeName) {
      showToast("Mohon lengkapi seluruh kolom kontak pendaftaran dan nama parfum.", "error");
      return;
    }

    const orderId = `HIM-${Math.floor(1000 + Math.random() * 9000)}`;
    let price = 500000;
    let categoryName = "Standard Bespoke (50ml)";
    let pointsEarned = 60; 

    if (orderCategory === "basic") {
      price = 200000;
      categoryName = "Basic Bespoke (30ml)";
      pointsEarned = 20; 
    } else if (orderCategory === "premium") {
      price = 1000000;
      categoryName = "Premium Bespoke (50ml)";
      pointsEarned = 150; 
    }

    let finalFormula: Formula;
    if (builderMode === "quiz") {
      const rec = getQuizRecommendation();
      finalFormula = rec.formula;
    } else {
      finalFormula = {
        top: detectedNotes.top,
        middle: detectedNotes.middle,
        base: detectedNotes.base
      };
    }

    const newOrder: Order = {
      id: orderId,
      customerName,
      email: customerEmail,
      phone: customerPhone,
      category: categoryName,
      price,
      pointsEarned,
      perfumeName,
      scentStory: builderMode === "manual" ? scentStoryText : `Kuesioner AI-Matcher: Suasana ${quizAnswers.vibes || "Klasik"}`,
      plateText: (orderCategory === "premium") ? engravingText : "N/A", 
      formula: finalFormula,
      status: "Pesanan",
      notes: specialNotes || "Tidak ada instruksi tambahan.",
      createdAt: new Date().toISOString().split('T')[0]
    };

    setOrders([newOrder, ...orders]);

    // Update / Register Loyalty Program
    const existingIndex = loyaltyUsers.findIndex(u => u.phone === customerPhone);
    if (existingIndex > -1) {
      const updated = [...loyaltyUsers];
      updated[existingIndex].points += pointsEarned;
      const currentPts = updated[existingIndex].points;
      
      if (currentPts >= 6000) updated[existingIndex].tier = "Gold Member (Premium Natural Access)";
      else if (currentPts >= 1500) updated[existingIndex].tier = "Silver Member (Standard Custom Plates)";
      setLoyaltyUsers(updated);
    } else {
      let tier = "Bronze Member (Basic Custom)";
      if (pointsEarned >= 6000) tier = "Gold Member (Premium Natural Access)";
      else if (pointsEarned >= 1500) tier = "Silver Member (Standard Custom Plates)";

      const newUser: LoyaltyUser = {
        phone: customerPhone,
        name: customerName,
        points: pointsEarned,
        tier
      };
      setLoyaltyUsers([...loyaltyUsers, newUser]);
    }

    setOrderSuccess({
      orderId,
      customerName,
      categoryName,
      price,
      pointsEarned,
      perfumeName,
      plateText: (orderCategory === "premium") ? engravingText : null,
      finalFormula
    });

    showToast("Pesanan Bespoke Anda berhasil dibuat!", "success");

    // Reset fields
    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
    setPerfumeName("");
    setEngravingText("");
    setSpecialNotes("");
    setScentStoryText("");
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {orderSuccess ? (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-stone-900 border border-emerald-500/30 rounded-3xl p-6 md:p-10 max-w-2xl mx-auto space-y-6 text-center shadow-2xl"
        >
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
            <Check className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-serif font-bold text-stone-100">Bespoke Order Didaftarkan!</h3>
            <p className="text-xs text-stone-400">Gunakan nomor pesanan berikut di tab Cek Status untuk memantau pengerjaan secara live.</p>
          </div>

          <div className="bg-stone-950 rounded-xl p-4 border border-stone-800 inline-block text-center px-10">
            <span className="text-[10px] text-stone-400 block uppercase tracking-widest font-bold">Nomor Pesanan</span>
            <span className="text-3xl font-mono font-extrabold text-amber-400 tracking-wider block mt-1">{orderSuccess.orderId}</span>
          </div>

          <div className="bg-stone-950 rounded-xl p-5 border border-stone-850 text-left space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-400">Nama Parfum:</span>
              <span className="font-semibold text-amber-400">"{orderSuccess.perfumeName}"</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Nama Pelanggan:</span>
              <span className="font-semibold text-stone-200">{orderSuccess.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Layanan Dipilih:</span>
              <span className="font-semibold text-stone-300">{orderSuccess.categoryName}</span>
            </div>
            {orderSuccess.plateText && (
              <div className="flex justify-between text-amber-400 font-medium font-serif">
                <span>Label Plat Ukiran:</span>
                <span>"{orderSuccess.plateText}"</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-stone-400">Total Harga:</span>
              <span className="font-bold text-amber-500 text-sm">Rp {orderSuccess.price.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-green-400">
              <span>Bonus Member Points:</span>
              <span className="font-bold">+{orderSuccess.pointsEarned} Poin</span>
            </div>
            <div className="h-px bg-stone-800 my-2" />
            <div className="space-y-1 font-light">
              <span className="font-bold text-stone-300 block mb-1">Formula Scent Story Anda:</span>
              <div className="flex justify-between text-[11px] font-mono border-b border-stone-900 pb-1">
                <span className="text-emerald-400">Top Note:</span> <span>{orderSuccess.finalFormula.top}</span>
              </div>
              <div className="flex justify-between text-[11px] font-mono border-b border-stone-900 pb-1">
                <span className="text-purple-400">Middle Note:</span> <span>{orderSuccess.finalFormula.middle}</span>
              </div>
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-amber-400">Base Note:</span> <span>{orderSuccess.finalFormula.base}</span>
              </div>
            </div>
          </div>

          <div className="bg-stone-950 rounded-2xl p-5 border border-amber-500/10 text-left space-y-4">
            <div className="flex items-center gap-2 border-b border-stone-850 pb-2.5">
              <CreditCard className="w-5 h-5 text-amber-400" />
              <div>
                <h4 className="text-xs font-bold text-stone-200 uppercase tracking-widest">Instruksi & Skema Pembayaran</h4>
                <p className="text-[10px] text-stone-400 font-light">Pemesanan diproses manual. Silakan transfer ke rekening resmi Himmel.</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-stone-900/60 p-3.5 rounded-xl border border-stone-850 space-y-1">
                <span className="text-[9px] text-stone-450 font-bold uppercase tracking-widest block">Metode 1: Transfer BCA</span>
                <span className="font-bold text-stone-200 block text-[13px] font-mono select-all">8012-3456-78</span>
                <span className="text-[10px] text-stone-400 block">a.n. PT Himmel Extended Indonesia</span>
              </div>
              <div className="bg-stone-900/60 p-3.5 rounded-xl border border-stone-850 space-y-1">
                <span className="text-[9px] text-stone-450 font-bold uppercase tracking-widest block">Metode 2: Bank Mandiri</span>
                <span className="font-bold text-stone-200 block text-[13px] font-mono select-all">137-00-2468-135</span>
                <span className="text-[10px] text-stone-400 block">a.n. PT Himmel Extended Indonesia</span>
              </div>
            </div>

            <div className="bg-amber-500/5 p-4 rounded-xl border border-amber-500/10 space-y-1.5 text-xs">
              <span className="font-bold text-amber-400 block">⚠️ Penting untuk Diingat:</span>
              <ul className="list-disc pl-4 text-[11px] text-stone-300 space-y-1.5 font-light">
                <li>Transfer nominal pas sebesar <span className="font-bold text-amber-500">Rp {orderSuccess.price.toLocaleString('id-ID')}</span> agar verifikasi instant.</li>
                <li>Setelah transfer, hubungi admin dan kirimkan No. Order <span className="font-mono font-bold text-amber-400">{orderSuccess.orderId}</span> via WhatsApp di bawah.</li>
              </ul>
            </div>

            <a
              href={`https://wa.me/628123456789?text=Halo%20Admin%20Himmel%20Extended!%20Saya%20ingin%20mengonfirmasi%20pembayaran%20untuk%20pesanan%20bespoke%20berikut:%0A%0A-%20*No%20Order*:%20${orderSuccess.orderId}%0A-%20*Nama%20Pelanggan*:%20${orderSuccess.customerName}%0A-%20*Kategori%20Layanan*:%20${orderSuccess.categoryName}%0A-%20*Nama%20Parfum*:%20${orderSuccess.perfumeName}%0A-%20*Total%20Harga*:%20Rp%20${orderSuccess.price.toLocaleString('id-ID')}%0A%0ASubjek:%20Konfirmasi%20Transfer%20Bespoke.%20Saya%20lampirkan%20bukti%20pembayarannya%20di%20sini.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-650 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl text-xs transition duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              Kirim Bukti Pembayaran ke WhatsApp Admin
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
            <button 
              onClick={() => onNavigateToTab("tracking", orderSuccess.orderId)}
              className="bg-amber-505 hover:bg-amber-400 text-stone-950 font-bold px-6 py-2.5 rounded-xl transition text-xs shadow-md shadow-amber-500/10 cursor-pointer"
            >
              🔍 Pantau Progress Curing & Kirim
            </button>
            <button 
              onClick={() => setOrderSuccess(null)}
              className="bg-stone-850 hover:bg-stone-800 text-stone-300 px-6 py-2.5 rounded-xl transition text-xs border border-stone-800 cursor-pointer"
            >
              Racik Formula Baru 🧪
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8">
          {/* COLUMN LEFT: BUILDER SCENT */}
          <div className="lg:col-span-7 bg-stone-900/60 border border-stone-800 rounded-3xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-stone-800 pb-4 gap-3">
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-100 flex items-center gap-1.5">
                  <FlaskConical className="w-5 h-5 text-amber-500" /> Bespoke Scent Lab
                </h3>
                <p className="text-xs text-stone-400 font-light">Kustomisasi wewangian secara manual atau dengan pemandu cerdas</p>
              </div>
              <div className="bg-stone-950 p-1 rounded-xl border border-stone-850 flex text-xs">
                <button
                  type="button"
                  onClick={() => setBuilderMode("manual")}
                  className={`px-3 py-1.5 rounded-lg transition-all font-semibold cursor-pointer ${
                    builderMode === "manual" ? "bg-amber-500 text-stone-950" : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  Ketik Cerita (Manual)
                </button>
                <button
                  type="button"
                  onClick={() => setBuilderMode("quiz")}
                  className={`px-3 py-1.5 rounded-lg transition-all font-semibold cursor-pointer ${
                    builderMode === "quiz" ? "bg-amber-500 text-stone-950" : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  Bantuan AI-Matcher
                </button>
              </div>
            </div>

            {/* MODE A: SCENT NARRATIVE STORY */}
            {builderMode === "manual" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="p-4 bg-stone-950 rounded-2xl border border-stone-850 text-xs text-stone-400 leading-relaxed space-y-1.5">
                  <span className="font-bold text-amber-400 flex items-center gap-1">✍️ Scent Story Customizer (Terjemah Cerita)</span>
                  <p className="font-light">Sistem kami memetakan kata puitis dan ingatan parfum Anda secara instan ke struktur minyak atsiri murni yang seimbang.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-300">Tuliskan memori atau impian parfum yang ingin Anda miliki:</label>
                  <textarea
                    rows={4}
                    required
                    value={scentStoryText}
                    onChange={(e) => setScentStoryText(e.target.value)}
                    placeholder="Contoh: Saya memori wangi hutan basah pinus berair sehabis hujan deras dengan secangkir teh panas manis di pagi hari..."
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 leading-relaxed"
                  />
                  <div className="flex justify-between items-center text-[10px] text-stone-500">
                    <span>Coba ketik kata puitis: hutan, hujan, mawar, kelapa, vanila, mewah, mint, kayu, kopi, teh.</span>
                    <span>{scentStoryText.length} karakter</span>
                  </div>
                </div>

                {/* Detected notes list */}
                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-400" /> Hasil Penguraian Formula Esensi:
                  </h5>
                  
                  <div className="space-y-2.5">
                    {/* Top */}
                    <div className="flex gap-3 bg-stone-950 p-3 rounded-xl border border-stone-850 items-center">
                      <div className="w-8 h-8 rounded-lg bg-stone-900 border border-emerald-500/20 flex items-center justify-center text-xs text-emerald-400 font-bold">🍃</div>
                      <div className="text-xs">
                        <span className="text-stone-450 block text-[10px] uppercase font-bold font-mono">Top Note (Pembuka Aroma)</span>
                        <span className="text-stone-200 font-medium">{isAnalyzing ? "Menganalisis cerita..." : detectedNotes.top}</span>
                      </div>
                    </div>
                    {/* Middle */}
                    <div className="flex gap-3 bg-stone-950 p-3 rounded-xl border border-stone-850 items-center">
                      <div className="w-8 h-8 rounded-lg bg-stone-900 border border-purple-500/20 flex items-center justify-center text-xs text-purple-400 font-bold">🌸</div>
                      <div className="text-xs">
                        <span className="text-stone-450 block text-[10px] uppercase font-bold font-mono">Middle Note (Jantung Karakter)</span>
                        <span className="text-stone-200 font-medium">{isAnalyzing ? "Menyinkronkan resep..." : detectedNotes.middle}</span>
                      </div>
                    </div>
                    {/* Base */}
                    <div className="flex gap-3 bg-stone-950 p-3 rounded-xl border border-stone-850 items-center">
                      <div className="w-8 h-8 rounded-lg bg-stone-900 border border-amber-500/20 flex items-center justify-center text-xs text-amber-400 font-bold">🪵</div>
                      <div className="text-xs">
                        <span className="text-stone-450 block text-[10px] uppercase font-bold font-mono">Base Note (Ketahanan Wewangian)</span>
                        <span className="text-stone-200 font-medium">{isAnalyzing ? "Memilih material..." : detectedNotes.base}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {orderCategory === "premium" ? (
                  <div className="p-3 bg-yellow-550/15 rounded-xl border border-yellow-500/20 text-[10px] text-yellow-400 flex items-center gap-2 font-mono">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Minyak atsiri alami murni (Private Vault) murni non-sintetis otomatis aktif.</span>
                  </div>
                ) : orderCategory === "standard" ? (
                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/15 text-[10px] text-amber-300 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Lengkap dengan kustom label plat kuningan metal murni & tutup kayu solid dipajang mewah.</span>
                  </div>
                ) : (
                  <div className="p-3 bg-stone-950 rounded-xl border border-stone-850 text-[10px] text-stone-400 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Paket Basic 30ml ekonomis, simpel, wangi mewah tahan lama.</span>
                  </div>
                )}
              </div>
            )}

            {/* MODE B: QUIZ METHOD */}
            {builderMode === "quiz" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center text-xs border-b border-stone-850 pb-3">
                  <span className="font-bold text-amber-500 tracking-wider">LANGKAH {quizStep} DARI 3</span>
                  <div className="flex gap-1.5">
                    <span className={`w-8 h-1 rounded ${quizStep >= 1 ? 'bg-amber-500' : 'bg-stone-800'}`} />
                    <span className={`w-8 h-1 rounded ${quizStep >= 2 ? 'bg-amber-500' : 'bg-stone-800'}`} />
                    <span className={`w-8 h-1 rounded ${quizStep >= 3 ? 'bg-amber-500' : 'bg-stone-800'}`} />
                  </div>
                </div>

                {quizStep === 1 && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-bold text-stone-100 font-serif">1. Di suasana bagaimana Anda ingin memancarkan wewangian ini?</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: "Kasual/Segar", desc: "Aroma pagi hari, olahraga ringan, atau santai.", icon: "🍃" },
                        { label: "Elegan/Formal", desc: "Pertemuan bisnis, acara gala, atau kerja wibawa.", icon: "👔" },
                        { label: "Romantis/Manis", desc: "Karakter menggoda beludru, kencan malam romantis.", icon: "🌹" },
                        { label: "Misterius/Unik", desc: "Paduan eksentrik, unik untuk mencuri perhatian.", icon: "🔮" }
                      ].map(item => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            setQuizAnswers({ ...quizAnswers, vibes: item.label });
                            setQuizStep(2);
                          }}
                          className={`p-4 rounded-2xl text-left border transition-all h-28 flex flex-col justify-between cursor-pointer ${
                            quizAnswers.vibes === item.label
                              ? "bg-amber-500/10 border-amber-500"
                              : "bg-stone-950 border-stone-850 hover:border-stone-750"
                          }`}
                        >
                          <span className="text-xl">{item.icon}</span>
                          <div>
                            <div className="text-xs font-bold text-stone-200">{item.label}</div>
                            <div className="text-[10px] text-stone-400 mt-0.5 leading-tight font-light">{item.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 2 && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-bold text-stone-100 font-serif">2. Karakter dasaran aroma mana yang paling disukai hidung Anda?</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: "Woody (Kayu)", desc: "Cendana, gaharu kuno, cedar basah. Earthy hangat.", icon: "🪵" },
                        { label: "Citrus & Fruity", desc: "Lemon, mandarin segar, grapefruit. Ceria berenergi.", icon: "🍋" },
                        { label: "Floral (Bunga)", desc: "Mawar, lavender, jasmine sambac. Anggun klasik.", icon: "🌸" },
                        { label: "Oriental & Spice", desc: "Vanilla, cinnamon, warm amber. Manis memikat.", icon: "🌶️" }
                      ].map(item => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            setQuizAnswers({ ...quizAnswers, scentFamily: item.label });
                            setQuizStep(3);
                          }}
                          className={`p-4 rounded-2xl text-left border transition-all h-28 flex flex-col justify-between cursor-pointer ${
                            quizAnswers.scentFamily === item.label
                              ? "bg-amber-500/10 border-amber-500"
                              : "bg-stone-950 border-stone-850 hover:border-stone-750"
                          }`}
                        >
                          <span className="text-xl">{item.icon}</span>
                          <div>
                            <div className="text-xs font-bold text-stone-200">{item.label}</div>
                            <div className="text-[10px] text-stone-400 mt-0.5 leading-tight font-light">{item.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={() => setQuizStep(1)} className="text-xs text-amber-500 underline mt-2 block hover:text-amber-400 cursor-pointer">← Kembali</button>
                  </div>
                )}

                {quizStep === 3 && (
                  <div className="space-y-4 animate-fadeIn">
                    <h4 className="text-sm font-bold text-stone-100 font-serif">3. Seberapa kuat penyebaran & ketahanan aroma yang diinginkan?</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "Intimate", desc: "Lembut, hanya tercium jarak dekat.", icon: "🕊️" },
                        { label: "Moderate", desc: "Sillage seimbang di udara sekita.", icon: "✨" },
                        { label: "Loud", desc: "Megah memikat seisi ruangan.", icon: "🔊" }
                      ].map(item => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setQuizAnswers({ ...quizAnswers, strength: item.label })}
                          className={`p-3 rounded-2xl text-left border transition-all h-32 flex flex-col justify-between cursor-pointer ${
                            quizAnswers.strength === item.label
                              ? "bg-amber-500/10 border-amber-500"
                              : "bg-stone-950 border-stone-850 hover:border-stone-750"
                          }`}
                        >
                          <span className="text-lg">{item.icon}</span>
                          <div>
                            <div className="text-xs font-bold text-stone-200">{item.label}</div>
                            <div className="text-[9px] text-stone-400 mt-0.5 leading-tight font-light">{item.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    {quizAnswers.strength && (
                      <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/15 text-center text-xs animate-pulse">
                        <span className="font-bold text-amber-400">Formula Pemandu Selesai!</span>
                        <p className="text-stone-405 text-[10px] mt-0.5 font-light">Kami telah merumuskan komposisi di modul kanan. Lengkapi formulir untuk memesan.</p>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-xs pt-2">
                      <button type="button" onClick={() => setQuizStep(2)} className="text-amber-500 underline cursor-pointer">← Kembali</button>
                      <button 
                        type="button"
                        onClick={() => {
                          setQuizAnswers({ vibes: "", scentFamily: "", strength: "" });
                          setQuizStep(1);
                        }}
                        className="text-stone-500 hover:text-stone-300 cursor-pointer"
                      >
                        Reset Kuesioner
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* COLUMN RIGHT: PREVIEW & LENGKAPI ORDER */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* REAL-TIME PREVIEW */}
            <div className="bg-stone-900 border border-amber-500/20 rounded-3xl p-5 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              <span className="text-[10px] text-amber-500 uppercase tracking-widest font-bold font-mono">🔬 Lab Formula Preview</span>
              
              {builderMode === "quiz" ? (
                <div className="mt-3 space-y-3">
                  {quizAnswers.strength ? (
                    <>
                      <div>
                        <h4 className="text-base font-serif font-bold text-stone-100">{getQuizRecommendation().name}</h4>
                        <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed font-light">{getQuizRecommendation().desc}</p>
                      </div>
                      <div className="bg-stone-950 rounded-xl p-3 border border-stone-850 text-xs space-y-2">
                        <div className="flex justify-between"><span className="text-emerald-400 font-semibold font-mono">Top Note:</span><span className="text-stone-300 font-light">{getQuizRecommendation().formula.top}</span></div>
                        <div className="flex justify-between"><span className="text-purple-400 font-semibold font-mono">Middle Note:</span><span className="text-stone-300 font-light">{getQuizRecommendation().formula.middle}</span></div>
                        <div className="flex justify-between"><span className="text-amber-400 font-semibold font-mono">Base Note:</span><span className="text-stone-300 font-light">{getQuizRecommendation().formula.base}</span></div>
                      </div>
                    </>
                  ) : (
                    <div className="py-8 text-center text-xs text-stone-500 font-light">Selesaikan kuesioner singkat AI-Matcher untuk melihat perpaduan aroma di sini.</div>
                  )}
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  <div>
                    <h4 className="text-base font-serif font-bold text-stone-100">Bespoke Custom Narrative</h4>
                    <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed font-light">Formulasi kustom ini diuraikan otomatis dari cerita ingatan yang Anda tulis.</p>
                  </div>
                  <div className="bg-stone-950 rounded-xl p-3 border border-stone-850 text-xs space-y-2">
                    <div className="flex justify-between"><span className="text-emerald-400 font-semibold font-mono">Top Note:</span><span className="text-stone-300 font-light text-right select-all">{detectedNotes.top}</span></div>
                    <div className="flex justify-between"><span className="text-purple-400 font-semibold font-mono">Middle Note:</span><span className="text-stone-300 font-light text-right select-all">{detectedNotes.middle}</span></div>
                    <div className="flex justify-between"><span className="text-amber-400 font-semibold font-mono">Base Note:</span><span className="text-stone-300 font-light text-right select-all">{detectedNotes.base}</span></div>
                    <div className="h-px bg-stone-850 my-1" />
                    <div className="flex justify-between text-[10px] text-stone-400">
                      <span>Metode Pelacakan Aroma:</span>
                      <span className="text-green-400 font-bold uppercase tracking-wider font-mono">100% Story Mapped</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ORDER CONTACT INFO FORM */}
            <div className="bg-stone-900/60 border border-stone-800 rounded-3xl p-5 space-y-4 shadow-xl">
              <span className="text-[10px] text-amber-500 uppercase tracking-widest font-bold block font-mono">🛍️ Kontak & Pemesanan</span>
              
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                
                {/* Price / Kategori Selector */}
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block font-mono">Kategori Layanan Bespoke Anda</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: "basic", label: "Basic (30ml)", price: "200rb", pts: "20" },
                      { id: "standard", label: "Standard (50ml)", price: "500rb", pts: "60" },
                      { id: "premium", label: "Premium (50ml)", price: "1jt", pts: "150" }
                    ].map(tier => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setOrderCategory(tier.id)}
                        className={`p-2 rounded-xl text-center border transition-all flex flex-col justify-between cursor-pointer ${
                          orderCategory === tier.id
                            ? "bg-amber-500 border-amber-500 text-stone-950"
                            : "bg-stone-950 border-stone-850 text-stone-300 hover:border-stone-800"
                        }`}
                      >
                        <span className="text-[9px] font-bold block">{tier.label}</span>
                        <span className="text-xs font-extrabold block my-0.5">{tier.price}</span>
                        <span className={`text-[8px] px-1 rounded inline-block font-mono ${orderCategory === tier.id ? 'bg-stone-950 text-amber-400' : 'bg-stone-900 text-stone-400'}`}>
                          +{tier.pts} Pts
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Laser Engraving text (Premium only) */}
                {orderCategory === "premium" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-1.5 bg-stone-950 p-3 rounded-xl border border-stone-800"
                  >
                    <label className="text-[9px] uppercase tracking-wider font-bold text-amber-400 block font-mono">🎁 Grafir Laser Nama Anda (Plat Logam Emas)</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Ahmad R. / Legacy Founder"
                      maxLength={25}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-1.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-serif"
                    />
                    <span className="text-[8px] text-stone-500 block font-light">Grafir laser premium dipasang kokoh bersama botol kaca murni.</span>
                  </motion.div>
                )}

                {/* Form fields */}
                <div className="space-y-3">
                  <div>
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Nama Parfum Bespoke Anda</label>
                    <input
                      type="text" 
                      required 
                      placeholder="Contoh: Midnight Velvet, Sunrise Oasis"
                      value={perfumeName}
                      onChange={(e) => setPerfumeName(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-serif font-bold tracking-wider"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Nama Lengkap Pemesan</label>
                    <input
                      type="text" 
                      required 
                      placeholder="Contoh: Ahmad Rifai"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Email Utama</label>
                      <input
                        type="email" 
                        required 
                        placeholder="ahmad@gmail.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">No. WhatsApp</label>
                      <input
                        type="tel" 
                        required 
                        placeholder="08123456789"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] uppercase tracking-wider font-bold text-stone-400 block mb-1 font-mono">Intruksi Khusus untuk Perfumer</label>
                    <textarea
                      rows={2}
                      placeholder="Contoh: Tolong buat agar wangi ambergris-nya matang menonjol..."
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl p-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500 leading-relaxed"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold py-3 rounded-xl text-xs tracking-wider uppercase transition shadow-lg shadow-amber-500/10 cursor-pointer"
                >
                  Pesan Bespoke Parfum 🧪
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
