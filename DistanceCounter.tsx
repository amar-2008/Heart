import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Heart, Clock, Calendar, Edit2, Check } from "lucide-react";

export default function DistanceCounter() {
  const [senderCity, setSenderCity] = useState(() => localStorage.getItem("lb_sender_city") || "كفر الشيخ، مصر");
  const [receiverCity, setReceiverCity] = useState(() => localStorage.getItem("lb_receiver_city") || "عنابة، الجزائر");
  const [distance, setDistance] = useState(() => Number(localStorage.getItem("lb_distance")) || 2854);
  const [startDate, setStartDate] = useState(() => localStorage.getItem("lb_start_date") || "2024-06-12");
  const [nextMeetDate, setNextMeetDate] = useState(() => localStorage.getItem("lb_meet_date") || "2026-10-18");
  
  const [isEditing, setIsEditing] = useState(false);
  const [tempSender, setTempSender] = useState(senderCity);
  const [tempReceiver, setTempReceiver] = useState(receiverCity);
  const [tempDistance, setTempDistance] = useState(distance);
  const [tempStartDate, setTempStartDate] = useState(startDate);
  const [tempMeetDate, setTempMeetDate] = useState(nextMeetDate);

  // Time elapsed state
  const [elapsed, setElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  // Time remaining to meet state
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      // Calculate elapsed since start date
      const start = new Date(startDate);
      const now = new Date();
      const diffElapsed = Math.max(0, now.getTime() - start.getTime());
      
      const secondsE = Math.floor((diffElapsed / 1000) % 60);
      const minutesE = Math.floor((diffElapsed / (1000 * 60)) % 60);
      const hoursE = Math.floor((diffElapsed / (1000 * 60 * 60)) % 24);
      const daysE = Math.floor(diffElapsed / (1000 * 60 * 60 * 24));

      setElapsed({ days: daysE, hours: hoursE, minutes: minutesE, seconds: secondsE });

      // Calculate countdown to next meet
      const meet = new Date(nextMeetDate);
      const diffRemaining = meet.getTime() - now.getTime();
      
      if (diffRemaining > 0) {
        const secondsR = Math.floor((diffRemaining / 1000) % 60);
        const minutesR = Math.floor((diffRemaining / (1000 * 60)) % 60);
        const hoursR = Math.floor((diffRemaining / (1000 * 60 * 60)) % 24);
        const daysR = Math.floor(diffRemaining / (1000 * 60 * 60 * 24));
        setRemaining({ days: daysR, hours: hoursR, minutes: minutesR, seconds: secondsR });
      } else {
        setRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate, nextMeetDate]);

  const handleSave = () => {
    setSenderCity(tempSender);
    setReceiverCity(tempReceiver);
    setDistance(tempDistance);
    setStartDate(tempStartDate);
    setNextMeetDate(tempMeetDate);

    localStorage.setItem("lb_sender_city", tempSender);
    localStorage.setItem("lb_receiver_city", tempReceiver);
    localStorage.setItem("lb_distance", tempDistance.toString());
    localStorage.setItem("lb_start_date", tempStartDate);
    localStorage.setItem("lb_meet_date", tempMeetDate);
    setIsEditing(false);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xl overflow-hidden relative" id="distance-counter-card">
      <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-50 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800 font-sans flex items-center gap-2">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse" />
          <span>جسور الهوى والمسافة</span>
        </h3>
        <button
          onClick={() => {
            if (isEditing) {
              handleSave();
            } else {
              setTempSender(senderCity);
              setTempReceiver(receiverCity);
              setTempDistance(distance);
              setTempStartDate(startDate);
              setTempMeetDate(nextMeetDate);
              setIsEditing(true);
            }
          }}
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 bg-rose-50 hover:bg-rose-100 py-1.5 px-3 rounded-full transition-all duration-200"
          id="toggle-edit-distance-btn"
        >
          {isEditing ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>حفظ الإعدادات</span>
            </>
          ) : (
            <>
              <Edit2 className="w-3.5 h-3.5" />
              <span>تعديل اللقاء والمدن</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {isEditing ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4 text-right bg-rose-50/50 p-4 rounded-2xl border border-rose-100"
            dir="rtl"
            id="distance-settings-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">مدينتك أنت (المرسل):</label>
                <input
                  type="text"
                  value={tempSender}
                  onChange={(e) => setTempSender(e.target.value)}
                  className="w-full text-sm bg-white border border-rose-200 rounded-xl px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">مدينتها هي (المستقبلة):</label>
                <input
                  type="text"
                  value={tempReceiver}
                  onChange={(e) => setTempReceiver(e.target.value)}
                  className="w-full text-sm bg-white border border-rose-200 rounded-xl px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المسافة بينكما (كم):</label>
                <input
                  type="number"
                  value={tempDistance}
                  onChange={(e) => setTempDistance(Number(e.target.value))}
                  className="w-full text-sm bg-white border border-rose-200 rounded-xl px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">بداية الحكاية (تاريخ الحب):</label>
                <input
                  type="date"
                  value={tempStartDate}
                  onChange={(e) => setTempStartDate(e.target.value)}
                  className="w-full text-sm bg-white border border-rose-200 rounded-xl px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">موعد اللقاء القادم:</label>
                <input
                  type="date"
                  value={tempMeetDate}
                  onChange={(e) => setTempMeetDate(e.target.value)}
                  className="w-full text-sm bg-white border border-rose-200 rounded-xl px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Visual Arc representation */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative py-12 flex flex-col items-center justify-center overflow-hidden" id="visual-bridge">
              {/* Background star accents */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Glow effects around hearts */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Text for Cities */}
              <div className="flex justify-between w-full h-full text-white px-2 sm:px-6 relative z-10 w-full mb-4">
                {/* Sender side */}
                <div className="text-center">
                  <div className="inline-flex p-2 bg-rose-500/10 rounded-full border border-rose-500/30 text-rose-400 mb-1 animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold tracking-wide">{senderCity}</h4>
                  <span className="text-[10px] text-slate-400 font-mono">أنت</span>
                </div>

                {/* Receiver side */}
                <div className="text-center">
                  <div className="inline-flex p-2 bg-pink-500/10 rounded-full border border-pink-500/30 text-pink-400 mb-1 animate-bounce" style={{ animationDelay: '0.3s' }}>
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold tracking-wide text-pink-200">{receiverCity}</h4>
                  <span className="text-[10px] text-slate-400 font-mono">حبيبتك</span>
                </div>
              </div>

              {/* Heart Path Arc */}
              <div className="w-full max-w-sm px-4 relative flex items-center justify-center py-6">
                <svg className="w-full h-16 text-slate-700 overflow-visible" stroke="currentColor" fill="none">
                  <path
                    d="M 10 50 Q 150 -10 290 50"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="stroke-rose-400/50"
                  />
                  {/* Glowing line travel effect */}
                  <path
                    d="M 10 50 Q 150 -10 290 50"
                    strokeWidth="2.5"
                    className="stroke-rose-500"
                    strokeDasharray="40 180"
                    style={{
                      strokeDashoffset: "-10",
                      animation: "love-flow 4s linear infinite"
                    }}
                  />
                </svg>

                {/* Floating Heart Icon at the center */}
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                    scale: [0.95, 1.1, 0.95]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute p-2 bg-rose-600 rounded-full text-white shadow-lg shadow-rose-600/30 z-10 -mt-6"
                >
                  <Heart className="w-5 h-5 fill-current text-white" />
                </motion.div>
              </div>

              {/* Distance Label */}
              <div className="text-center relative z-10">
                <p className="text-xs text-rose-300 font-medium tracking-widest uppercase mb-1">المسافة التي تعبُرها نبضاتنا</p>
                <h4 className="text-3xl font-extrabold font-mono text-white tracking-tight flex items-baseline justify-center gap-1.5">
                  <span>{distance.toLocaleString("ar-EG")}</span>
                  <span className="text-sm font-sans font-normal text-slate-400">كيلومتر</span>
                </h4>
              </div>
            </div>

            {/* Counters Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Relationship Clock */}
              <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-5 text-right" dir="rtl" id="love-clock-widget">
                <div className="flex justify-between items-center mb-3">
                  <div className="p-1.5 bg-rose-100 rounded-xl text-rose-600">
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <h5 className="font-bold text-slate-800 text-sm">شريط أيام عشقنا</h5>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="p-2 bg-white rounded-xl border border-rose-100 shadow-sm leading-tight">
                    <span className="block text-xl font-bold font-mono text-rose-600">{elapsed.days}</span>
                    <span className="text-[10px] text-slate-500">يوم</span>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-rose-100 shadow-sm leading-tight">
                    <span className="block text-xl font-bold font-mono text-rose-600">{elapsed.hours}</span>
                    <span className="text-[10px] text-slate-500">ساعة</span>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-rose-100 shadow-sm leading-tight">
                    <span className="block text-xl font-bold font-mono text-rose-600">{elapsed.minutes}</span>
                    <span className="text-[10px] text-slate-500">دقيقة</span>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-rose-100 shadow-sm leading-tight">
                    <span className="block text-xl font-bold font-mono text-rose-600">{elapsed.seconds}</span>
                    <span className="text-[10px] text-slate-500">ثانية</span>
                  </div>
                </div>
                <p className="text-right text-[10px] text-slate-500 mt-2">بداية مشوارنا منذ: <span className="font-semibold text-rose-500 font-mono">{startDate}</span></p>
              </div>

              {/* Next Meet Countdown */}
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-2xl p-5 text-right" dir="rtl" id="meet-countdown-widget">
                <div className="flex justify-between items-center mb-3">
                  <div className="p-1.5 bg-white/20 rounded-xl text-white">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <h5 className="font-bold text-white text-sm">المتبقي على عناق اللقاء</h5>
                </div>
                {remaining.days || remaining.hours || remaining.minutes || remaining.seconds ? (
                  <div className="grid grid-cols-4 gap-2 text-center font-mono">
                    <div className="p-2 bg-white/10 backdrop-blur-sm rounded-xl leading-tight">
                      <span className="block text-xl font-bold text-white">{remaining.days}</span>
                      <span className="text-[10px] text-rose-100">يوم</span>
                    </div>
                    <div className="p-2 bg-white/10 backdrop-blur-sm rounded-xl leading-tight">
                      <span className="block text-xl font-bold text-white">{remaining.hours}</span>
                      <span className="text-[10px] text-rose-100">ساعة</span>
                    </div>
                    <div className="p-2 bg-white/10 backdrop-blur-sm rounded-xl leading-tight">
                      <span className="block text-xl font-bold text-white">{remaining.minutes}</span>
                      <span className="text-[10px] text-rose-100">دقيقة</span>
                    </div>
                    <div className="p-2 bg-white/10 backdrop-blur-sm rounded-xl leading-tight">
                      <span className="block text-xl font-bold text-white">{remaining.seconds}</span>
                      <span className="text-[10px] text-rose-100">ثانية</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-2">
                    <Heart className="w-6 h-6 fill-current text-yellow-300 animate-ping mb-1" />
                    <span className="text-sm font-bold text-white">لقد حان وقت عناقنا السعيد!</span>
                  </div>
                )}
                <p className="text-right text-[10px] text-rose-100 mt-2">موعدنا القادم المرتقب: <span className="font-semibold text-yellow-200 font-mono">{nextMeetDate}</span></p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes love-flow {
          0% { stroke-dashoffset: 220; }
          100% { stroke-dashoffset: -200; }
        }
      `}</style>
    </div>
  );
}
