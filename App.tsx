import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Compass, MessageSquareCode, Gift, Sparkles, Star, Edit, Check, Eye } from "lucide-react";

// Sub-components import
import DistanceCounter from "./DistanceCounter";
import LoveJar from "./LoveJar";
import LoveCoupons from "./LoveCoupons";
import CassettePlayer from "./CassettePlayer";
import WishSky from "./WishSky";
import AICompliment from "./AICompliment";
import CrystalBallView from "./CrystalBallView";

export default function App() {
  const [partnerName, setPartnerName] = useState(() => localStorage.getItem("lb_partner_name") || "الاء (لولي) ❤️");
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(partnerName);

  // Default to showing the magic crystal ball immediately in a dark room!
  const [showMagicBall, setShowMagicBall] = useState(true);
  const [activeTab, setActiveTab] = useState("distance");

  const savePartnerName = () => {
    if (tempName.trim()) {
      setPartnerName(tempName);
      localStorage.setItem("lb_partner_name", tempName);
    }
    setIsEditingName(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-rose-50/40 via-[#fdf7f7] to-pink-50/20 text-slate-800 pb-16">
      
      {/* Immersive Dark Room Crystal Ball Layer */}
      <AnimatePresence>
        {showMagicBall && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -200, filter: "blur(40px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 overflow-hidden"
          >
            <CrystalBallView onOpenSurprises={() => setShowMagicBall(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upper Floating Romantic Sheen */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-rose-100/30 to-transparent pointer-events-none -z-10" />

      {/* Main Luxury Title Header */}
      <div className="max-w-7xl mx-auto px-4 pt-10 sm:pt-14 relative" dir="rtl">
        <div className="flex flex-col md:flex-row justify-between items-center bg-white/75 backdrop-blur-md rounded-3xl p-6 border border-rose-100/70 shadow-lg mb-8 gap-4">
          
          {/* Couple Header Branding */}
          <div className="flex items-center gap-4 text-right">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-500 to-pink-550 flex items-center justify-center text-white shadow-md shadow-rose-200">
                <Heart className="w-8 h-8 fill-current" />
              </div>
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1 bg-yellow-400 p-1 rounded-full border-2 border-white text-slate-950 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
              </motion.div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                {isEditingName ? (
                  <div className="flex items-center gap-1.5 no-sky-trigger">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="bg-rose-50 border border-rose-300 rounded-xl px-2.5 py-1 text-sm font-bold text-slate-800 outline-none"
                    />
                    <button
                      onClick={savePartnerName}
                      className="p-1 px-2.5 bg-rose-600 text-white rounded-lg text-xs font-bold hover:bg-rose-700 transition cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 group">
                    <h1 className="text-xl sm:text-2xl font-black text-rose-950 font-sans">{partnerName}</h1>
                    <button
                      onClick={() => {
                        setTempName(partnerName);
                        setIsEditingName(true);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded-lg transition duration-150 cursor-pointer"
                      title="تغيير اسم رفيقة عمرك"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">مرحباً بكِ في منصتكِ الخاصة المليئة بنبضات حبيبك البعيد 💖</p>
            </div>
          </div>

          {/* Return to Magic Crystal Ball & Branding Quote */}
          <div className="text-center md:text-left flex flex-col items-center md:items-end gap-2 font-serif" dir="rtl">
            <button
              onClick={() => setShowMagicBall(true)}
              className="py-1.5 px-4 rounded-full bg-purple-950/90 border border-purple-500/30 text-purple-200 hover:bg-purple-900 text-[11px] font-bold shadow-md flex items-center gap-1.5 transition cursor-pointer"
            >
              <span>دخول الغرفة السحرية والبلورة 🔮</span>
            </button>
            <div className="text-right">
              <span className="text-[10px] text-rose-400 font-extrabold uppercase tracking-widest block font-sans">HEARTS BRIDGE PLATFORM</span>
              <span className="text-xs font-bold text-slate-500 block">"برغم آلاف الكيلومترات.. يسكن القلبُ داخل النبض."</span>
            </div>
          </div>
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-8 border-b border-rose-100/30 pb-4">
          <button
            onClick={() => setActiveTab("distance")}
            className={`flex items-center gap-2 py-3 px-5 rounded-full text-xs font-extrabold transition-all duration-300 shadow-sm cursor-pointer border ${
              activeTab === "distance"
                ? "bg-rose-600 text-white border-rose-700 shadow-md shadow-rose-200"
                : "bg-white hover:bg-rose-50/50 text-slate-600 border-rose-100/60"
            }`}
          >
            <Compass className="w-4.5 h-4.5" />
            <span>نبضات المسافة واللقاء</span>
          </button>

          <button
            onClick={() => setActiveTab("ai-jar")}
            className={`flex items-center gap-2 py-3 px-5 rounded-full text-xs font-extrabold transition-all duration-300 shadow-sm cursor-pointer border ${
              activeTab === "ai-jar"
                ? "bg-rose-600 text-white border-rose-700 shadow-md shadow-rose-200"
                : "bg-white hover:bg-rose-50/50 text-slate-600 border-rose-100/60"
            }`}
          >
            <MessageSquareCode className="w-4.5 h-4.5" />
            <span>رسائل الهوى وبرطمان المشاعر</span>
          </button>

          <button
            onClick={() => setActiveTab("coupons")}
            className={`flex items-center gap-2 py-3 px-5 rounded-full text-xs font-extrabold transition-all duration-300 shadow-sm cursor-pointer border ${
              activeTab === "coupons"
                ? "bg-rose-600 text-white border-rose-700 shadow-md shadow-rose-200"
                : "bg-white hover:bg-rose-50/50 text-slate-600 border-rose-100/60"
            }`}
          >
            <Gift className="w-4.5 h-4.5" />
            <span>كوبونات التدليل</span>
          </button>

          <button
            onClick={() => setActiveTab("music-wishes")}
            className={`flex items-center gap-2 py-3 px-5 rounded-full text-xs font-extrabold transition-all duration-300 shadow-sm cursor-pointer border ${
              activeTab === "music-wishes"
                ? "bg-rose-600 text-white border-rose-700 shadow-md shadow-rose-200"
                : "bg-white hover:bg-rose-50/50 text-slate-600 border-rose-100/60"
            }`}
          >
            <Star className="w-4.5 h-4.5" />
            <span>ألحان الكاسيت وسماء الأمنيات</span>
          </button>
        </div>

        {/* Tab content renderer with smooth dynamic scale fading */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {activeTab === "distance" && (
              <motion.div
                key="distance"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                <DistanceCounter />
              </motion.div>
            )}

            {activeTab === "ai-jar" && (
              <motion.div
                key="ai-jar"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                <LoveJar />
                <AICompliment />
              </motion.div>
            )}

            {activeTab === "coupons" && (
              <motion.div
                key="coupons"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                <LoveCoupons />
              </motion.div>
            )}

            {activeTab === "music-wishes" && (
              <motion.div
                key="music"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                <CassettePlayer />
                <WishSky />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
