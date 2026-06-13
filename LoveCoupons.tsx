import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, AlertCircle, Calendar, Gift, CheckCircle, Tag } from "lucide-react";
import { LoveCoupon } from "./types";

export default function LoveCoupons() {
  const defaultCoupons: LoveCoupon[] = [
    {
      id: "coupon-1",
      title: "سهرة سينما ومكالمة ممتدة",
      description: "صالح لمشاهدة فيلم تحبينه سوياً والتحدث بعده طوال الليل دون إقفال الخط.",
      isRedeemed: false,
      iconName: "Movie",
      bgGradient: "from-amber-400 to-rose-500",
      promoCode: "LOVE-CINEMA-3000"
    },
    {
      id: "coupon-2",
      title: "تذكرة إنهاء الخناقة فوراً",
      description: "الكارت السحري لإنهاء أي سوء تفاهم فوراً بمصالحة عاطفية وبدون أسئلة عتاب!",
      isRedeemed: false,
      iconName: "Peace",
      bgGradient: "from-blue-400 to-purple-600",
      promoCode: "PEACE-HEALING-999"
    },
    {
      id: "coupon-3",
      title: "هدية مفاجئة تصل لباب بيتكِ",
      description: "عند استخدام هذا الكوبون، يلتزم حبيبك بشراء وإرسال هدية حقيقية تحبينها فوراً.",
      isRedeemed: false,
      iconName: "Gift",
      bgGradient: "from-indigo-400 to-pink-600",
      promoCode: "MYSTERY-DELIVERY-777"
    },
    {
      id: "coupon-4",
      title: "أغنية خاصة مسجلة بصوتي",
      description: "سأقوم بتسجيل دندنة أو إلقاء شعري دافئ خصيصاً لكِ وإرساله لتستمعي إليه قبل النوم.",
      isRedeemed: false,
      iconName: "Music",
      bgGradient: "from-emerald-400 to-teal-600",
      promoCode: "AUDIO-SWEET-TUNES"
    },
    {
      id: "coupon-5",
      title: "صالح لمحادثة مكياج وتسوق كاملة",
      description: "تذكرة تمنحكِ حق التحدث عن المكياج أو الملابس أو طيف تفاصِيل يومكِ مع الاستماع والشغف التام لـ ساعتين متواصلتين!",
      isRedeemed: false,
      iconName: "Heart",
      bgGradient: "from-pink-400 to-rose-600",
      promoCode: "HEAR-EVERY-TINY-DETAIL"
    },
    {
      id: "coupon-6",
      title: "عزومة عشاء بيتزا أو وجبة مفضلة دليفري",
      description: "سأتولى طلب عشاء دليفري فاخر إلى موقعك في أي وقت تحددينه لأشارككِ الأكل عبر الكاميرا.",
      isRedeemed: false,
      iconName: "Pizza",
      bgGradient: "from-amber-500 to-orange-600",
      promoCode: "PIZZA-NIGHT-DELIVERED"
    }
  ];

  const [coupons, setCoupons] = useState<LoveCoupon[]>(() => {
    const saved = localStorage.getItem("lb_love_coupons");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return defaultCoupons; }
    }
    return defaultCoupons;
  });

  const [selectedCoupon, setSelectedCoupon] = useState<LoveCoupon | null>(null);
  const [showHeartsExploder, setShowHeartsExploder] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; rotate: number }[]>([]);

  useEffect(() => {
    localStorage.setItem("lb_love_coupons", JSON.stringify(coupons));
  }, [coupons]);

  const handleRedeem = (couponId: string) => {
    // Generate lovely floating hearts particles
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100, // random start horizontal
      y: Math.random() * 100, // random vertical
      rotate: Math.random() * 360,
    }));
    setParticles(newParticles);
    setShowHeartsExploder(true);

    const nowStr = new Date().toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, isRedeemed: true, redeemedAt: nowStr } : c))
    );

    if (selectedCoupon && selectedCoupon.id === couponId) {
      setSelectedCoupon((prev) => prev ? { ...prev, isRedeemed: true, redeemedAt: nowStr } : null);
    }

    // Hide particle exploder after 3 seconds
    setTimeout(() => {
      setShowHeartsExploder(false);
      setParticles([]);
    }, 3000);
  };

  const handleReset = () => {
    if (confirm("هل تودين إعادة تصفير كافة الكوبونات لاستخدامها من جديد؟")) {
      setCoupons(defaultCoupons);
      setSelectedCoupon(null);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xl overflow-hidden relative" id="love-coupons-card">
      <div className="absolute top-0 left-0 w-32 h-32 bg-rose-50 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <div className="flex justify-between items-center mb-6" dir="rtl">
        <div className="text-right">
          <h3 className="text-xl font-bold text-slate-800 font-sans flex items-center gap-2">
            <Gift className="w-6 h-6 text-pink-500" />
            <span>كوبونات الدلال العاطفي</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">كروت هدايا متبادلة لحبيبة قلبي البعيدة، تفعّلها متى شاءت</p>
        </div>
        <button
          onClick={handleReset}
          className="text-[10px] text-slate-400 hover:text-rose-500 bg-slate-50 hover:bg-rose-50 font-semibold py-1 px-2.5 rounded-lg border border-slate-100 transition-all cursor-pointer"
        >
          إعادة تعيين الكروت
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" dir="rtl">
        {coupons.map((coupon) => (
          <motion.div
            key={coupon.id}
            whileHover={{ y: -4, scale: 1.02 }}
            className={`border rounded-2xl overflow-hidden shadow-sm flex flex-col relative ${
              coupon.isRedeemed ? "bg-slate-50/70 border-slate-200" : "bg-white border-rose-100"
            }`}
            onClick={() => setSelectedCoupon(coupon)}
            id={`coupon-card-${coupon.id}`}
          >
            {/* Coupon Notch / Ticket style */}
            <div className="absolute top-1/2 -left-3 w-6 h-6 bg-rose-50 rounded-full border border-rose-100/30 shadow-inner z-10 -translate-y-1/2" />
            <div className="absolute top-1/2 -right-3 w-6 h-6 bg-rose-50 rounded-full border border-rose-100/30 shadow-inner z-10 -translate-y-1/2" />

            {/* Header pattern banner */}
            <div className={`p-4 bg-gradient-to-r ${coupon.bgGradient} text-white text-right relative overflow-hidden h-28 flex flex-col justify-between`}>
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex justify-between items-start">
                <Tag className="w-5 h-5 text-white/80" />
                {coupon.isRedeemed ? (
                  <span className="text-[9px] font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider">تم الاستخدام</span>
                ) : (
                  <span className="text-[9px] font-bold bg-white/30 px-2 py-0.5 rounded-full uppercase tracking-wider">كارت غير مفعّل</span>
                )}
              </div>
              <h4 className="text-sm font-bold tracking-wide mt-2">{coupon.title}</h4>
            </div>

            {/* Body */}
            <div className="p-4 flex-1 flex flex-col justify-between text-right text-xs">
              <p className="text-slate-600 line-clamp-3 mb-4 leading-relaxed font-sans">{coupon.description}</p>
              
              <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                <span className="font-mono text-[9px] text-slate-400 tracking-wider">كود الكوبون: {coupon.promoCode}</span>
                <span className="text-xs font-bold text-rose-500 group-hover:underline flex items-center gap-1 cursor-pointer">
                  {coupon.isRedeemed ? (
                    <span className="text-[10px] text-slate-500 flex items-center gap-1 font-bold">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />
                      مستعمل
                    </span>
                  ) : (
                    <span className="text-xs text-rose-600 hover:text-rose-700 font-bold">افتح الكارت ←</span>
                  )}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Exploding Hearts (When redeemed) */}
      <AnimatePresence>
        {showHeartsExploder && (
          <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" id="hearts-party-exploder">
            {particles.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0.1, x: `50vw`, y: `50vh` }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.5, 1.5, 1, 0.8],
                  x: [`50vw`, `${p.x}vw`],
                  y: [`50vh`, `${p.y}vh`],
                  rotate: [0, p.rotate]
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="absolute text-3xl select-none"
              >
                {idx % 3 === 0 ? "❤️" : idx % 3 === 1 ? "🌸" : "💖"}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Coupon Details Modal */}
      <AnimatePresence>
        {selectedCoupon && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl border border-rose-100 text-right"
              dir="rtl"
              onClick={(e) => e.stopPropagation()}
              id="coupon-modal-dialog"
            >
              {/* Pattern Banner representing an old romantic ticket */}
              <div className={`p-6 text-white text-right relative bg-gradient-to-b ${selectedCoupon.bgGradient} py-10 overflow-hidden`}>
                <div className="absolute top-1/2 left-0 -translate-x-1/2 w-8 h-8 rounded-full bg-white" />
                <div className="absolute top-1/2 right-0 translate-x-1/2 w-8 h-8 rounded-full bg-white" />
                <div className="flex justify-between items-center mb-4">
                  <div className="p-1.5 bg-white/20 rounded-xl">
                    <Sparkles className="w-5 h-5 text-yellow-200" />
                  </div>
                  <span className="text-xs tracking-wider opacity-90 block uppercase font-bold font-mono">قسيمة مخصصة للتدليل</span>
                </div>
                <h4 className="text-xl font-black mt-2 leading-tight">{selectedCoupon.title}</h4>
              </div>

              {/* Ticket details */}
              <div className="p-6 space-y-6">
                <div>
                  <h5 className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider mb-2">تعليمات وشروط الاستعمال</h5>
                  <p className="text-sm text-slate-700 leading-relaxed font-sans">{selectedCoupon.description}</p>
                </div>

                <div className="bg-rose-50/50 rounded-2xl p-4 border border-rose-100 flex justify-between items-center font-sans">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-mono">الكود الترويجي للمطالبة:</span>
                    <span className="text-xs font-bold font-mono text-rose-500 bg-rose-100/80 px-2 py-0.5 rounded-md mt-1 inline-block select-all">{selectedCoupon.promoCode}</span>
                  </div>
                  <Tag className="w-5 h-5 text-rose-400" />
                </div>

                {selectedCoupon.isRedeemed ? (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center gap-3 justify-start">
                    <div className="p-2 bg-emerald-100 text-emerald-500 rounded-full">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-semibold leading-tight">تاريخ الاستخدام والتفعيل:</span>
                      <span className="text-xs text-slate-700 font-bold mt-1 inline-block">{selectedCoupon.redeemedAt}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 bg-yellow-50 text-yellow-800 p-3 rounded-2xl text-xs leading-relaxed">
                    <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0" />
                    <p>عند الضغط على تفعيل، ستنعكس على الفور حالة الهدايا الرقمية لتُسجل كـمُستعملة ولن نتمكن من التراجع في هذا القرار، هيا رتبي مع حبيبكِ الموعد!</p>
                  </div>
                )}

                {/* Footer Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedCoupon(null)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-bold py-3 px-4 rounded-xl transition cursor-pointer"
                  >
                    إغلاق العرض
                  </button>

                  {!selectedCoupon.isRedeemed && (
                    <button
                      onClick={() => handleRedeem(selectedCoupon.id)}
                      className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-sm font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-rose-200 transition cursor-pointer"
                      id="redeem-action-btn"
                    >
                      <Heart className="w-4.5 h-4.5 fill-current" />
                      <span>تفعيل الكوبون الآن</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
