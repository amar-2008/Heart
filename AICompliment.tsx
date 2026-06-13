import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Heart, Sparkles, Copy, Mail, RefreshCw, Feather } from "lucide-react";

export default function AICompliment() {
  const [senderName, setSenderName] = useState(() => localStorage.getItem("lb_sender_name") || "حبيبكِ");
  const [receiverName, setReceiverName] = useState(() => localStorage.getItem("lb_receiver_name") || "حبيبتي الغالية");
  
  // States for letter generator
  const [theme, setTheme] = useState("التعبير عن لوعة الشوق وعذاب المسافة");
  const [details, setDetails] = useState("");
  const [tone, setTone] = useState("رومانسي بليغ فصيح يلامس القلب الشاعري");
  const [generatedLetter, setGeneratedLetter] = useState("");
  const [isGeneratingLetter, setIsGeneratingLetter] = useState(false);

  // States for Quick short compliments
  const [quickCompliment, setQuickCompliment] = useState("أنتِ لستِ بعيدة عن قلبي.. أنتِ تسكنين فيه، والمسافات مجرد بضعة أرقام وهمية لئيمة.");
  const [isGeneratingCompliment, setIsGeneratingCompliment] = useState(false);

  const [copiedLetter, setCopiedLetter] = useState(false);
  const [copiedCompliment, setCopiedCompliment] = useState(false);

  const handleCopy = (text: string, isLetter: boolean) => {
    navigator.clipboard.writeText(text);
    if (isLetter) {
      setCopiedLetter(true);
      setTimeout(() => setCopiedLetter(false), 2000);
    } else {
      setCopiedCompliment(true);
      setTimeout(() => setCopiedCompliment(false), 2000);
    }
  };

  const generateLetter = async () => {
    setIsGeneratingLetter(true);
    setGeneratedLetter("");
    try {
      const response = await fetch("/api/gemini/letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName,
          receiverName,
          theme,
          details,
          tone
        })
      });

      const data = await response.json();
      if (data.letter) {
        setGeneratedLetter(data.letter);
      } else {
        setGeneratedLetter(data.error || "تعذر صياغة الرسالة الشاعرية للأسف.");
      }
    } catch (e) {
      setGeneratedLetter("عذراً حبيبي، حدث خطأ أثناء تحفيز أوتار الكتابة الشاعرية.");
    } finally {
      setIsGeneratingLetter(false);
    }
  };

  const generateQuickCompliment = async () => {
    setIsGeneratingCompliment(true);
    try {
      const response = await fetch("/api/gemini/compliment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: "arabic" })
      });
      const data = await response.json();
      if (data.compliment) {
        setQuickCompliment(data.compliment);
      }
    } catch (e) {
      setQuickCompliment("أنتِ الشمس التي تشرق في صباح روحي، حتى وإن غُيبتِ خلف الغمام.");
    } finally {
      setIsGeneratingCompliment(false);
    }
  };

  useEffect(() => {
    localStorage.setItem("lb_sender_name", senderName);
    localStorage.setItem("lb_receiver_name", receiverName);
  }, [senderName, receiverName]);

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xl overflow-hidden relative" id="ai-compliment-card">
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50 rounded-full blur-3xl -z-10" />

      {/* Grid section split: Daily compliment & complex letters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Letter Configuration form */}
        <div className="lg:col-span-5 flex flex-col justify-between" dir="rtl">
          <div className="space-y-4 text-right">
            <div>
              <h3 className="text-xl font-bold text-slate-800 font-sans flex items-center justify-start gap-1.5">
                <Feather className="w-6 h-6 text-rose-500" />
                <span>مولّد الرسائل العاطفية بذكاء جيمي</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">دع الذكاء الاصطناعي يعزف مشاعرك على ورق الورد ويصيغها بليغة تسرّ روحها</p>
            </div>

            <div className="space-y-3 bg-rose-50/30 p-4 rounded-2xl border border-rose-100">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-500 mb-0.5">اسمك أنت (المرسل):</label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full text-xs bg-white border border-rose-200 rounded-xl px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-rose-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 mb-0.5">اسمها هي (المستقبلة):</label>
                  <input
                    type="text"
                    value={receiverName}
                    onChange={(e) => setReceiverName(e.target.value)}
                    className="w-full text-xs bg-white border border-rose-200 rounded-xl px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-rose-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">المزاج العاطفي / المناسبة:</label>
                <input
                  type="text"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full text-xs bg-white border border-rose-200 rounded-xl px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-rose-400 font-sans"
                  placeholder="مثال: التعبير عن الاعتذار أو شوق المسافات"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">تفاصيل وذكريات خاصة تدمج بالرسالة (اختياري):</label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="مثال: ذكري يوم لقائنا الأول وصوت ضحكتكِ، وهديتك الوردة..."
                  rows={2}
                  className="w-full text-xs bg-white border border-rose-200 rounded-xl p-2 outline-none focus:ring-2 focus:ring-rose-400 resize-none font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5 font-bold">نمط الكتابة والأدب:</label>
                <div className="flex gap-1.5 flex-wrap">
                  {[
                    "بليغ فصيح يلامس القلب الشاعري",
                    "عامي دافئ عذب مريح ومألوف",
                    "طريف وعفوي لبث الفرح",
                    "قصيدة وألحان عميقة"
                  ].map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setTone(style)}
                      className={`text-[9px] font-bold py-1 px-2 rounded-full border transition cursor-pointer ${
                        tone === style
                          ? "bg-rose-500 border-rose-600 text-white"
                          : "bg-white border-rose-100 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {style.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={generateLetter}
                disabled={isGeneratingLetter}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 disabled:from-rose-300 disabled:to-pink-400 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-rose-200 transition cursor-pointer"
                id="generate-love-letter-btn"
              >
                {isGeneratingLetter ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>يتم تدوين مشاعرك الشاعرية...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>توليد رسالة حب عذبة جيمي</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Output display Sheet & Compliments Drawer */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          {/* Quick random compliment / sweet word bar */}
          <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100" dir="rtl">
            <div className="flex justify-between items-center mb-2.5">
              <button
                onClick={generateQuickCompliment}
                disabled={isGeneratingCompliment}
                className="text-[10px] font-bold text-rose-500 hover:text-rose-700 flex items-center gap-1 bg-white hover:bg-rose-100 px-2.5 py-1 rounded-full border border-rose-200 transition duration-150 cursor-pointer"
                id="quick-compliment-btn"
              >
                {isGeneratingCompliment ? (
                  <RefreshCw className="w-3 h-3 animate-spin" />
                ) : (
                  <Sparkles className="w-3 h-3" />
                )}
                <span>كلام حلو كبسة زر</span>
              </button>
              <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1 font-mono">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
                <span>عبارة غزل اليوم لإشعال الفرح:</span>
              </h4>
            </div>

            <div className="bg-white rounded-xl p-3 text-right text-xs relative overflow-hidden group min-h-[48px] flex items-center justify-between gap-3 border border-slate-50">
              <button
                onClick={() => handleCopy(quickCompliment, false)}
                className="text-slate-300 hover:text-slate-600 transition shrink-0"
                title="نسخ العبارة لترسلها لها في الشات"
              >
                {copiedCompliment ? (
                  <span className="text-[9px] text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md font-bold">تم النسخ</span>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
              <p className="text-rose-900 font-medium italic leading-relaxed text-right font-serif flex-1">{quickCompliment}</p>
            </div>
          </div>

          {/* Letter Output Visual Envelope/Sheet */}
          <div className="relative min-h-[280px] bg-amber-50 rounded-2xl p-6 shadow-md border-x-8 border-y border-amber-100 flex flex-col justify-between" id="visual-mail-envelope">
            <div className="absolute top-2 left-2 w-10 h-10 border-t border-l border-amber-300 rounded-tl-sm opacity-50" />
            <div className="absolute bottom-2 right-2 w-10 h-10 border-b border-r border-amber-300 rounded-br-sm opacity-50" />

            <div className="flex justify-between items-center mb-4 pb-2 border-b border-amber-200/90" dir="rtl">
              <div className="flex items-center gap-1.5 text-slate-800">
                <Mail className="w-5 h-5 text-amber-600" />
                <span className="font-serif font-black text-sm">مكتوب باسم الحب والوفاء</span>
              </div>
              {generatedLetter && (
                <button
                  onClick={() => handleCopy(generatedLetter, true)}
                  className="text-xs bg-amber-100/90 text-amber-800 hover:bg-amber-200 font-bold px-2.5 py-1 rounded-lg border border-amber-200 transition cursor-pointer flex items-center gap-1"
                >
                  {copiedLetter ? (
                    <span className="text-emerald-600 font-bold text-[9px]">تم نسخ الرسول!</span>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>انسخ لمشاركتها</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Letter typing viewport container */}
            <div className="flex-1 overflow-y-auto max-h-[190px] pr-1">
              <AnimatePresence mode="wait">
                {isGeneratingLetter ? (
                  <motion.div
                    key="stub-loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-3 py-6"
                  >
                    <div className="relative w-12 h-12 flex items-center justify-center bg-rose-50 rounded-full border border-rose-200">
                      <Feather className="w-6 h-6 text-rose-500 animate-bounce" />
                    </div>
                    <p className="text-xs text-amber-800 font-serif font-extrabold animate-pulse">
                      يتم تسييل الحبر العذب، ومزج المشاعر بمرور جيمي... لحظات وسيضاء السطر...
                    </p>
                  </motion.div>
                ) : generatedLetter ? (
                  <motion.div
                    key="compiled-letter"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-right whitespace-pre-line text-slate-800 font-serif leading-relaxed text-sm antialiased"
                    dir="rtl"
                  >
                    {generatedLetter}
                  </motion.div>
                ) : (
                  <motion.div
                    key="ready-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-2 text-slate-400 py-10"
                  >
                    <Mail className="w-10 h-10 text-amber-200" />
                    <p className="text-xs font-serif italic text-amber-700/60 leading-relaxed max-w-xs block mx-auto">
                      المسافات الفاصلة تصمت حينما تمسك بالريشة؛ اضبط رفيقة قلمك باليمين، وسيرسم ذكاء جيمي رسالة منسقة تفيض عاطفة.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Visual envelope closure decoration seal */}
            <div className="flex justify-between items-end border-t border-amber-200/40 pt-3 text-[10px] text-amber-700 font-mono mt-4">
              <span>خُتم بوعْرة الوفاء البعيدة</span>
              <span className="font-sans font-bold">بين {senderName} و {receiverName}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
