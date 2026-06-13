import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageCircle, Heart, Plus, Trash2, Send } from "lucide-react";
import { DailyNote } from "./types";

export default function LoveJar() {
  const initialNotes: DailyNote[] = [
    { id: "note-1", text: "كل كيلومتر يبعدنا عن بعضنا هو مجرد تذكير بمدى روعة العاطفة التي تلغي المسافات بين قلبينا.", category: "شوق", isRevealed: false },
    { id: "note-2", text: "أنتِ لستِ بعيدة.. أنا فقط أستنشق الهواء الذي مر من فوق نافذتكِ بالأمس.", category: "شوق", isRevealed: false },
    { id: "note-3", text: "الحب الحقيقي لا يعني ألا نفترق أبداً، بل يعني أن نفترق برغم المسافة، ولا شيء أبداً يتغير في الأعماق.", category: "عام", isRevealed: false },
    { id: "note-4", text: "تحدي اليوم: سجلي لي رسالة صوتية مدتها 10 ثوانٍ تضحكين فيها فقط! ضحكتكِ هي دواء قلبي.", category: "تحدي", isRevealed: false },
    { id: "note-5", text: "أعلم أنكِ متعبة الآن من البعد، لكن تذكري دائماً أن العناق القادم سيجعلنا ننسى كل شهور الفراق.", category: "شوق", isRevealed: false },
    { id: "note-6", text: "إن كان للجمالِ وطنٌ، فعيناكِ هما العاصمة الرسمية والوحيدة.", category: "غزل", isRevealed: false },
    { id: "note-7", text: "حتى ونحن متباعدان، شاشتنا المضيئة تجمعنا بصفاء حكاياتنا.. أحبكِ البارحة واليوم وإلى الأبد.", category: "عام", isRevealed: false },
    { id: "note-8", text: "تحدي اليوم: اختاري لي صورة سيلفي مضحكة أو لطيفة من معرض صورك لتكون خلفية هاتفي طوال الأسبوع.", category: "تحدي", isRevealed: false },
    { id: "note-9", text: "يقال أن النوم يحارب الاشتياق، لكن حتى في أحلامي أجدني أقطع المسافات طائراً لأمسك بيدكِ.", category: "مضحك", isRevealed: false },
    { id: "note-10", text: "أنتِ القصيدة العذبة التي لا تُمل، واللحن الذي لا يهدأ في بالي المزدحم.", category: "غزل", isRevealed: false }
  ];

  const [notes, setNotes] = useState<DailyNote[]>(() => {
    const saved = localStorage.getItem("lb_love_notes");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return initialNotes; }
    }
    return initialNotes;
  });

  const [selectedNote, setSelectedNote] = useState<DailyNote | null>(null);
  const [newNoteText, setNewNoteText] = useState("");
  const [newNoteCategory, setNewNoteCategory] = useState<"شوق" | "غزل" | "مضحك" | "عام" | "تحدي">("عام");
  const [isLidShaking, setIsLidShaking] = useState(false);

  useEffect(() => {
    localStorage.setItem("lb_love_notes", JSON.stringify(notes));
  }, [notes]);

  const drawNote = () => {
    if (notes.length === 0) return;

    setIsLidShaking(true);
    setTimeout(() => {
      setIsLidShaking(false);
      const randomIndex = Math.floor(Math.random() * notes.length);
      const chosen = notes[randomIndex];
      setSelectedNote(chosen);

      // Save a trace that this note was read/revealed
      setNotes((prev) =>
        prev.map((n) => (n.id === chosen.id ? { ...n, isRevealed: true } : n))
      );
    }, 850);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const newNote: DailyNote = {
      id: `note-${Date.now()}`,
      text: newNoteText.trim(),
      category: newNoteCategory,
      isRevealed: false
    };

    setNotes((prev) => [newNote, ...prev]);
    setNewNoteText("");
    alert("تم وضع رسالتكِ السحرية بداخل البرطمان بنجاح!");
  };

  const handleDeleteNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("هل تود حذف هذه الرسالة من البرطمان نهائياً؟")) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (selectedNote?.id === id) {
        setSelectedNote(null);
      }
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xl relative" id="love-jar-card">
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/30 rounded-full blur-3xl -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Add customized Notes & Notes list */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between" dir="rtl">
          <div className="space-y-4 text-right">
            <div>
              <h4 className="text-md font-bold text-slate-800 flex items-center justify-start gap-1">
                <Plus className="w-5 h-5 text-rose-500" />
                <span>أضف رسالة مخصصة للبرطمان</span>
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">اكتب لها كلاماً دافئاً وتحديات يومية عشوائية تقرأها بمفردها</p>
            </div>

            <form onSubmit={handleAddNote} className="space-y-3 bg-rose-50/50 border border-slate-100 p-4 rounded-2xl">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">نوع العاطفة:</label>
                <div className="flex gap-1.5 flex-wrap">
                  {(["شوق", "غزل", "تحدي", "مضحك", "عام"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewNoteCategory(cat)}
                      className={`text-[10px] font-bold py-1 px-2.5 rounded-full border transition cursor-pointer ${
                        newNoteCategory === cat
                          ? "bg-rose-500 border-rose-600 text-white"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">الرسالة العاطفية:</label>
                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="مثال: تذكري دائماً أنني أحبك بمقدار النجوم التي في سمائنا..."
                  rows={3}
                  className="w-full text-xs bg-white border border-rose-100 rounded-xl p-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-rose-400 font-sans resize-none placeholder-slate-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>رمي الرسالة في البرطمان</span>
              </button>
            </form>

            {/* Scrollable list of available messages in the jar */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-slate-400 font-mono">الإجمالي: {notes.length} رسالة</span>
                <h5 className="text-xs font-bold text-slate-800">قائمة الرسائل النشطة حالياً:</h5>
              </div>
              <div className="max-h-[170px] overflow-y-auto border border-slate-50 rounded-xl space-y-1.5 pr-1 text-right scrollbar-thin scrollbar-thumb-rose-200">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className="p-2 border border-slate-100 rounded-lg bg-white/50 text-[11px] flex justify-between items-center group gap-2"
                  >
                    <button
                      onClick={(e) => handleDeleteNote(note.id, e)}
                      className="text-slate-300 hover:text-red-500 transition focus:outline-none cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex-1 min-w-0 pr-1">
                      <p className="text-slate-700 truncate font-sans">{note.text}</p>
                    </div>
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-rose-100 text-rose-600 shrink-0">
                      {note.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Visual Jar */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center justify-center space-y-6">
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-800 flex items-center justify-center gap-1.5 font-sans">
              <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
              <span>برطمان الحكايا وكلمات الهوى</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">اضغط على البرطمان لسحب رسالة حُب دافئة وعشوائية مكتوبة من أجلكِ!</p>
          </div>

          {/* Interactive Jar SVG Canvas wrapper */}
          <div className="relative w-56 h-64 cursor-pointer" onClick={drawNote} id="glass-jar-graphics">
            {/* The Jar Cover Shake Animation */}
            <motion.div
              animate={isLidShaking ? {
                rotate: [-5, 5, -5, 5, 0],
                x: [-3, 3, -3, 3, 0]
              } : {}}
              transition={{ duration: 0.5, repeat: isLidShaking ? 2 : 0 }}
              className="absolute top-0 left-12 right-12 h-6 bg-rose-600 rounded-t-lg border-b-4 border-rose-700 shadow-md flex items-center justify-center z-10"
            >
              <div className="w-16 h-2 bg-yellow-300 rounded-full opacity-60" />
            </motion.div>

            {/* The Main Jar Body */}
            <div className="absolute top-5 inset-x-4 bottom-0 bg-gradient-to-b from-rose-50/20 to-white/60 border-2 border-rose-400 rounded-b-3xl rounded-t-xl shadow-lg shadow-rose-100/40 backdrop-blur-xs flex items-center justify-center overflow-hidden">
              {/* Vertical sheen reflections to make it look like thick glass */}
              <div className="absolute top-6 left-3 bottom-6 w-3 bg-white/40 rounded-full" />
              <div className="absolute top-6 right-3 bottom-6 w-1 bg-white/20 rounded-full" />

              {/* Glowing decorative tag on the jar */}
              <div className="absolute top-16 left-12 right-12 py-1 bg-amber-100/90 border border-amber-300 rounded-lg text-center shadow-inner select-none pointer-events-none">
                <span className="text-[10px] text-amber-800 font-extrabold uppercase font-mono tracking-widest flex items-center justify-center gap-1">
                  <Heart className="w-3 h-3 fill-current text-rose-500" />
                  برطمان الحب
                </span>
              </div>

              {/* Tiny Floating scroll-rolls of messages */}
              {notes.map((n, idx) => {
                const rotation = (idx * 37) % 70 - 35; // random feeling rotational angles
                const leftPos = 20 + ((idx * 13) % 60); // spreading layout
                const topPos = 40 + ((idx * 17) % 50); // stacking bottom height
                return (
                  <motion.div
                    key={n.id}
                    animate={{
                      y: [0, -3, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2 + (idx % 3),
                      repeat: Infinity,
                      delay: idx * 0.1,
                    }}
                    style={{
                      left: `${leftPos}%`,
                      top: `${topPos}%`,
                      transform: `rotate(${rotation}deg)`
                    }}
                    className={`absolute p-1 w-6 h-3 rounded-full border shadow-xs pointer-events-none flex items-center justify-center ${
                      n.isRevealed
                        ? "bg-rose-100/50 border-rose-300 text-rose-400"
                        : "bg-rose-400 border-rose-500 text-white"
                    }`}
                  >
                    <div className="w-4 h-0.5 bg-white/40 rounded-full" />
                  </motion.div>
                );
              })}

              {/* Heart beating core in the middle */}
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute w-12 h-12 bg-rose-500/10 rounded-full flex items-center justify-center border border-rose-500/20 shadow-inner bottom-8"
              >
                <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
              </motion.div>
            </div>
            
            {/* Click instructions */}
            <div className="absolute inset-x-0 bottom-4 text-center">
              <span className="text-[10px] text-rose-600 bg-rose-50 font-extrabold px-3 py-1 rounded-full border border-rose-200">اسحب رسالة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Message scroll detail modal */}
      <AnimatePresence>
        {selectedNote && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotate: 3 }}
              className="bg-amber-50 rounded-3xl max-w-sm w-full p-6 shadow-2xl border-4 border-amber-100 text-right relative overflow-hidden"
              dir="rtl"
              onClick={(e) => e.stopPropagation()}
              id="scrolling-note-popup"
            >
              {/* Paper roll lines backdrops */}
              <div className="absolute top-0 bottom-0 left-4 w-0.5 bg-red-200" />
              <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-red-200" opacity-50 />

              {/* Romantic background flower seal watermark */}
              <div className="absolute top-1/2 left-20 -translate-y-1/2 opacity-5 pointer-events-none select-none">
                <Heart className="w-48 h-48 text-rose-900 fill-current" />
              </div>

              {/* Scroll Details Header */}
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-rose-100">
                <span className="px-2.5 py-0.5 bg-rose-500 text-white text-[10px] font-extrabold rounded-full">
                  تصنيف: {selectedNote.category}
                </span>
                <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1 font-mono">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>رسالة من برطمان قلبي</span>
                </h4>
              </div>

              {/* Handwriting content body */}
              <div className="py-6 min-h-[140px] flex items-center justify-center">
                <p className="text-md font-sans text-rose-900 font-bold leading-relaxed pr-6 text-right font-serif antialiased bg-transparent border-none">
                  “ {selectedNote.text} ”
                </p>
              </div>

              {/* Seal Sticker element */}
              <div className="flex justify-between items-center pt-4 border-t border-rose-100 mt-2 z-10 relative">
                <span className="text-[10px] text-amber-700/80 font-mono">مرويّة بحب صافٍ عبر النبض</span>
                <button
                  onClick={() => setSelectedNote(null)}
                  className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs py-2 px-5 rounded-xl shadow-md shadow-rose-200 transition cursor-pointer"
                >
                  إرجاعها وإغلاق اللفة
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
