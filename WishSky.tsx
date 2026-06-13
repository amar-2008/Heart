import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Sparkles, Send, Trash2, Heart, HelpCircle } from "lucide-react";
import { WishStar } from "./types";

export default function WishSky() {
  const initialStars: WishStar[] = [
    { id: "star-1", text: "أن نحتسي قهوة الصباح معاً على شرفة حقيقية لا تفصلنا عنها أي شاشات.", sender: "البطل", x: 25, y: 30, size: 24, timestamp: "2026-06-12" },
    { id: "star-2", text: "أن نسافر معاً إلى جبال سويسرا ونلعب بالثلج حتى تتجمد يدينا ونضحك.", sender: "المحبوبة", x: 70, y: 25, size: 20, timestamp: "2026-06-12" },
    { id: "star-3", text: "تأسيس بيتنا الصغير الدافئ المليء بالكتب والورود والقطط الشقية.", sender: "البطل", x: 45, y: 60, size: 28, timestamp: "2026-06-12" }
  ];

  const [stars, setStars] = useState<WishStar[]>(() => {
    const saved = localStorage.getItem("lb_wish_stars");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return initialStars; }
    }
    return initialStars;
  });

  const [selectedStar, setSelectedStar] = useState<WishStar | null>(null);
  
  // Placement helpers
  const [clickCoords, setClickCoords] = useState<{ x: number; y: number } | null>(null);
  const [newWishText, setNewWishText] = useState("");
  const [wishSender, setWishSender] = useState<"حبيبي" | "حبيبتي">("حبيبي");
  const skyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    localStorage.setItem("lb_wish_stars", JSON.stringify(stars));
  }, [stars]);

  const handleSkyClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Avoid triggering when clicking existing buttons or dialogs
    const target = e.target as HTMLElement;
    if (target.closest(".no-sky-trigger")) return;

    if (skyRef.current) {
      const rect = skyRef.current.getBoundingClientRect();
      const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
      const yPercent = ((e.clientY - rect.top) / rect.height) * 100;

      // Ensure coords are within boundaries
      setClickCoords({
        x: Math.max(5, Math.min(95, xPercent)),
        y: Math.max(5, Math.min(90, yPercent))
      });
    }
  };

  const handleSaveWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWishText.trim() || !clickCoords) return;

    const sizeOptions = [16, 20, 24, 28];
    const newStar: WishStar = {
      id: `star-${Date.now()}`,
      text: newWishText.trim(),
      sender: wishSender === "حبيبي" ? "حبيبكِ" : "حبيبتكِ",
      x: clickCoords.x,
      y: clickCoords.y,
      size: sizeOptions[Math.floor(Math.random() * sizeOptions.length)],
      timestamp: new Date().toISOString().split("T")[0]
    };

    setStars((prev) => [...prev, newStar]);
    setNewWishText("");
    setClickCoords(null);
  };

  const handleDeleteStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("هل تود إزالة هذه الأمنية من السماء نهائياً؟")) {
      setStars((prev) => prev.filter((s) => s.id !== id));
      setSelectedStar(null);
    }
  };

  const handleClearAll = () => {
    if (confirm("هل تريد إفراغ سماء الأمنيات بالكامل وتصفير النجوم؟")) {
      setStars([]);
      setSelectedStar(null);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xl overflow-hidden relative animate-fade-in" id="wish-sky-card">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -z-10" />

      {/* Header section with explanations */}
      <div className="flex justify-between items-start mb-6" dir="rtl">
        <div className="text-right">
          <h3 className="text-xl font-bold text-slate-800 font-sans flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-500 fill-indigo-100 animate-pulse" />
            <span>سماء أمنياتنا المشتركة اللامعة</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">انقري في أي بقعة زرقاء فارغة من السماء لتعليق نجمة أمنية دافئة تتمنيان تحقيقها سوياً</p>
        </div>
        <button
          onClick={handleClearAll}
          className="text-[10px] text-slate-400 hover:text-red-500 bg-slate-50 hover:bg-rose-50 font-semibold py-1 px-2 rounded-lg border border-slate-100 transition cursor-pointer no-sky-trigger"
        >
          محو نجوم السماء
        </button>
      </div>

      {/* The main digital sky space */}
      <div
        ref={skyRef}
        onClick={handleSkyClick}
        className="w-full h-[380px] bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 rounded-3xl relative overflow-hidden border border-slate-800 cursor-crosshair group shadow-inner"
        id="sky-interactive-canvas"
      >
        {/* Constellations grids */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px]" />
        
        {/* Floating clouds in space */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-slate-950 to-transparent opacity-60 pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-96 h-28 bg-indigo-500/10 rounded-full blur-3xl opacity-30 pointer-events-none" />
        <div className="absolute top-10 right-10 w-72 h-20 bg-pink-500/5 rounded-full blur-2xl opacity-20 pointer-events-none" />

        {/* Instructions overlay when no stars are placed */}
        {stars.length === 0 && !clickCoords && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-slate-400 select-none pointer-events-none p-6">
            <Star className="w-10 h-10 text-indigo-400 animate-bounce mb-2" />
            <p className="text-sm font-semibold">سماءكِ هادئة وخالية من الأماني الآن...</p>
            <p className="text-xs text-slate-500 mt-1">اضغط في أي بقعة لترسم نجمة حب تضيء العتمة</p>
          </div>
        )}

        {/* Existing star instances placed */}
        {stars.map((star) => {
          const isSelected = selectedStar?.id === star.id;
          return (
            <motion.div
              key={star.id}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 no-sky-trigger"
            >
              {/* Pulsing glow ring around star */}
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2 + (star.size % 3), repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-yellow-400/30 blur-md"
                style={{ width: star.size * 2, height: star.size * 2, margin: -star.size / 2 }}
              />

              {/* Ticking actual star element */}
              <button
                onClick={() => setSelectedStar(star)}
                className="relative text-yellow-300 hover:text-yellow-100 transition focus:outline-none cursor-pointer"
              >
                <Star
                  style={{ width: star.size, height: star.size }}
                  className={`${isSelected ? "fill-yellow-100 text-yellow-100" : "fill-current"}`}
                />
              </button>
            </motion.div>
          );
        })}

        {/* Wish writing modal directly relative/embedded inside the sky */}
        <AnimatePresence>
          {clickCoords && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="absolute inset-x-4 bottom-4 md:inset-x-auto md:left-4 md:bottom-4 md:w-80 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border-2 border-indigo-400/50 text-right text-white z-20 no-sky-trigger"
              dir="rtl"
            >
              <h4 className="text-xs font-bold text-indigo-300 flex items-center justify-start gap-1">
                <Heart className="w-4 h-4 fill-current text-rose-500" />
                <span>تعليق أمنية جديدة في هذه البقعة 💫</span>
              </h4>

              <form onSubmit={handleSaveWish} className="mt-3 space-y-3">
                <div className="flex gap-2 items-center">
                  <span className="text-[10px] text-slate-400">كتبها:</span>
                  <button
                    type="button"
                    onClick={() => setWishSender("حبيبي")}
                    className={`text-[9px] font-bold py-0.5 px-2.5 rounded-full border transition cursor-pointer ${
                      wishSender === "حبيبي" ? "bg-rose-600 border-rose-500 text-white" : "bg-zinc-800 border-zinc-700 text-slate-300"
                    }`}
                  >
                    حبيبي
                  </button>
                  <button
                    type="button"
                    onClick={() => setWishSender("حبيبتي")}
                    className={`text-[9px] font-bold py-0.5 px-2.5 rounded-full border transition cursor-pointer ${
                      wishSender === "حبيبتي" ? "bg-pink-600 border-pink-500 text-white" : "bg-zinc-800 border-zinc-700 text-slate-300"
                    }`}
                  >
                    حبيبتي
                  </button>
                </div>

                <div>
                  <textarea
                    autoFocus
                    value={newWishText}
                    onChange={(e) => setNewWishText(e.target.value)}
                    placeholder="مثال: نقابل بعض في المطار ونجري في حضن بعض برغم كل كلام الناس..."
                    rows={2}
                    className="w-full text-xs bg-slate-950 border border-zinc-800 rounded-xl p-2 text-white outline-none focus:ring-2 focus:ring-indigo-400 resize-none font-sans placeholder-slate-500"
                  />
                </div>

                <div className="flex gap-2 h-7">
                  <button
                    type="button"
                    onClick={() => setClickCoords(null)}
                    className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-slate-300 text-[10px] font-bold rounded-lg transition"
                  >
                    إلغاء النجمة
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 shadow"
                  >
                    <Send className="w-3 h-3" />
                    <span>أنيروا النجمة</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selected star wish viewer popup */}
        <AnimatePresence>
          {selectedStar && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="absolute inset-x-4 top-4 md:inset-x-auto md:right-4 md:top-4 md:w-80 bg-zinc-950/95 p-4 rounded-2xl border border-yellow-400/40 text-right text-white z-20 no-sky-trigger"
              dir="rtl"
            >
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800 mb-2">
                <button
                  onClick={(e) => handleDeleteStar(selectedStar.id, e)}
                  className="text-zinc-500 hover:text-red-500 transition focus:outline-none cursor-pointer"
                  title="مسح النجمة من السماء"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] bg-yellow-400 text-slate-950 uppercase px-2 py-0.5 rounded-full font-extrabold font-mono text-[8px] animate-pulse">نجم أمنية</span>
                </div>
              </div>

              <div className="py-2">
                <p className="text-xs text-yellow-100 font-sans leading-relaxed tracking-wide">
                  “ {selectedStar.text} ”
                </p>
              </div>

              <div className="flex justify-between items-center text-[9px] text-slate-400 mt-2 pt-2 border-t border-zinc-900">
                <span>تاريخ التمني: {selectedStar.timestamp}</span>
                <span className="font-bold text-rose-400">بـقلم دافئ من: {selectedStar.sender}</span>
              </div>

              <button
                onClick={() => setSelectedStar(null)}
                className="w-full mt-3 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-[10px] font-extrabold py-1.5 px-3 rounded-lg transition"
              >
                أغلِق التفاصيل
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cute little hint bottom panel */}
      <div className="mt-4 flex items-center justify-end gap-2 text-slate-400 text-xs text-right pr-2">
        <span className="font-sans">اضغط على النجوم في السماء لقراءة الأماني المخلدة، واضغط في أي بقعة فارغة لكتابة أمنية جديدة معاً.</span>
        <HelpCircle className="w-4.5 h-4.5 text-indigo-400" />
      </div>
    </div>
  );
}
