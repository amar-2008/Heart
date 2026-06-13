import React, { useState, useEffect, useRef, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, Plus, Disc, ClipboardList } from "lucide-react";
import { SharedSong } from "./types";

export default function CassettePlayer() {
  const defaultPlaylist: SharedSong[] = [
    {
      id: "song-1",
      title: "الحنين والمسافات (بيانو هادئ)",
      artist: "ألحان تلاقي الأرواح",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      mood: "هدوء / اشتياق",
      notes: "كنت أستمع إليها وأنا أتذكر ملامح وجهكِ الجميل في لقائنا الأخير.. استمعي إليها قبل نومك واستشعري نبضاتي.",
      sender: "حبيبك"
    },
    {
      id: "song-2",
      title: "أوتار الشوك الوردي (رومانسية جيتار)",
      artist: "عزف القلوب المهاجرة",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      mood: "رومانسية دافئة",
      notes: "عزف ملهم يعبر عن سعادتي حينما نضحك معاً برغم كل آلاف البحار والحدود.",
      sender: "حبيبتك"
    },
    {
      id: "song-3",
      title: "تناغم السحر تحت النجوم",
      artist: "الحان دافئة للنوم",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
      mood: "نوم هادئ / أحلام",
      notes: "شغليها عندما تشعرين بالبرد أو بضيق الليل لتنامي كيرقة دافئة بحمايتي.",
      sender: "حبيبك"
    }
  ];

  const [playlist, setPlaylist] = useState<SharedSong[]>(() => {
    const saved = localStorage.getItem("lb_playlist");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return defaultPlaylist; }
    }
    return defaultPlaylist;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  
  // Custom adding cassette state
  const [newTitle, setNewTitle] = useState("");
  const [newArtist, setNewArtist] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newMood, setNewMood] = useState("");
  const [newNotes, setNewNotes] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSong = playlist[currentIndex] || playlist[0];

  useEffect(() => {
    localStorage.setItem("lb_playlist", JSON.stringify(playlist));
  }, [playlist]);

  // Audio loading & control
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [currentIndex]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) {
      alert("الرجاء إدخال الاسم وعنوان ملف الأغنية على الأقل.");
      return;
    }

    const newSong: SharedSong = {
      id: `song-${Date.now()}`,
      title: newTitle.trim(),
      artist: newArtist.trim() || "غير معروف",
      url: newUrl.trim(),
      mood: newMood.trim() || "عام",
      notes: newNotes.trim() || undefined,
      sender: "حبيبك"
    };

    setPlaylist((prev) => [...prev, newSong]);
    setNewTitle("");
    setNewArtist("");
    setNewUrl("");
    setNewMood("");
    setNewNotes("");
    setShowAddForm(false);
    alert("تم تخليد شريطك المميز بنجاح في المكتبة الموسيقية!");
  };

  const formatTime = (time: number) => {
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Visual equalizer bar array for realistic audio aesthetics
  const eqBars = Array.from({ length: 18 });

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xl overflow-hidden relative" id="retro-cassette-card">
      <div className="absolute top-0 left-0 w-32 h-32 bg-pink-50 rounded-full blur-3xl -z-10" />

      {/* Audio element holding state */}
      <audio
        ref={audioRef}
        src={currentSong?.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleNext}
      />

      {/* Header section */}
      <div className="flex justify-between items-center mb-6" dir="rtl">
        <div>
          <h3 className="text-xl font-bold text-slate-800 font-sans flex items-center gap-2">
            <Disc className="w-6 h-6 text-emerald-500 animate-spin" style={{ animationDuration: isPlaying ? '3s' : '0s' }} />
            <span>مشجّل كاسيت القلوب النوستالجي</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">قائمة من النغمات والألحان المشتركة لتقريب المسافات بالصوت والمشاعر</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 py-1.5 px-3 rounded-full transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>إضافة شريط موسيقي</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Playlists and additions */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between" dir="rtl">
          <AnimatePresence mode="wait">
            {showAddForm ? (
              <motion.form
                key="add-form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleAddSong}
                className="space-y-3 bg-emerald-50/50 border border-emerald-100 p-4 rounded-2xl"
              >
                <h4 className="text-xs font-bold text-slate-700">تخليد شريط كاسيت جديد</h4>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">اسم النغمة / الأغنية:</label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="فيروز - نسم علينا الهوا"
                      className="w-full text-xs bg-white border border-emerald-200 rounded-xl px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">العازف / الفنان:</label>
                    <input
                      type="text"
                      value={newArtist}
                      onChange={(e) => setNewArtist(e.target.value)}
                      placeholder="فيروز"
                      className="w-full text-xs bg-white border border-emerald-200 rounded-xl px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 mb-0.5">رابط ملف الصوت المباشر (MP3):</label>
                  <input
                    type="text"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="https://example.com/audio.mp3"
                    className="w-full text-xs bg-white border border-emerald-200 rounded-xl px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-emerald-400 font-mono"
                  />
                  <span className="text-[9px] text-slate-400 block mt-0.5">يمكنك استخدام روابط MP3 مباشرة أو روابط Sound Helix التجريبية</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">المزاج العاطفي:</label>
                    <input
                      type="text"
                      value={newMood}
                      onChange={(e) => setNewMood(e.target.value)}
                      placeholder="هدوء / اشتياق"
                      className="w-full text-xs bg-white border border-emerald-200 rounded-xl px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                  <div>
                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-3 rounded-xl text-xs shadow-sm mt-4 cursor-pointer"
                    >
                      تسجيل الكاسيت
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 mb-0.5">رسالة إهداء مع هذا الشريط:</label>
                  <textarea
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    rows={2}
                    placeholder="اكتبي مشاعرك عند سماع هذه الأغنية لتظهر لشريككِ..."
                    className="w-full text-xs bg-white border border-emerald-200 rounded-xl p-2 outline-none focus:ring-2 focus:ring-emerald-400 resize-none font-sans"
                  />
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="playlist-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Visual custom notes card of current playing tape */}
                {currentSong?.notes && (
                  <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 text-right">
                    <span className="text-[9px] font-bold bg-amber-200 text-amber-800 px-2 py-0.5 rounded-full inline-block mb-2">رسالة مرافقة للشريط دافئة:</span>
                    <p className="text-xs text-amber-900 leading-relaxed italic font-serif">“ {currentSong.notes} ”</p>
                    <div className="text-left mt-2 text-[10px] text-amber-700 font-mono">— كتبه {currentSong.sender}</div>
                  </div>
                )}

                {/* Song choice selection */}
                <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                  <h5 className="text-xs font-bold text-slate-700 mb-2">الأشرطة المحفوظة في علبة الكاسيت:</h5>
                  {playlist.map((song, idx) => (
                    <div
                      key={song.id}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setIsPlaying(true);
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer text-right flex items-center justify-between gap-3 ${
                        idx === currentIndex
                          ? "bg-slate-950 border-slate-950 text-white shadow-md shadow-slate-200"
                          : "bg-white border-slate-100 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold shrink-0 ${idx === currentIndex ? "bg-white/20 text-white" : "bg-slate-50 text-slate-500"}`}>
                        {song.mood}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold truncate font-sans">{song.title}</h4>
                        <p className={`text-[10px] truncate ${idx === currentIndex ? "text-slate-300" : "text-slate-400"}`}>{song.artist}</p>
                      </div>
                      <div className={`p-1.5 rounded-lg ${idx === currentIndex ? "bg-emerald-500 text-white" : "bg-emerald-50 text-emerald-600"}`}>
                        <Music className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Retrô Cassette graphical deck structure */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center justify-center space-y-6">
          <div className="w-full max-w-sm bg-slate-900 rounded-3xl p-5 border-4 border-slate-800 shadow-2xl relative" id="analog-tape-device">
            {/* Cassette Sheen & Branding Header */}
            <div className="flex justify-between items-center mb-4 text-white/50 px-2">
              <span className="text-[10px] font-mono tracking-widest">STEREO TAPE DECK</span>
              <span className="text-[9px] bg-yellow-400 text-slate-950 px-1 rounded-sm font-black uppercase">AUTO-REVERSE</span>
            </div>

            {/* The Cassette Body Wrapper */}
            <motion.div
              animate={isPlaying ? {
                y: [0, -1, 0, 1, 0]
              } : {}}
              transition={{ duration: 0.1, repeat: Infinity }}
              className="bg-zinc-800 border-2 border-zinc-700 rounded-2xl p-4 text-zinc-300 relative aspect-[1.58] overflow-hidden flex flex-col justify-between shadow-inner"
            >
              {/* Tape label details */}
              <div className="bg-amber-100 border-t-8 border-rose-500 text-slate-950 px-3 py-1.5 rounded-lg flex justify-between items-start font-mono z-10 relative">
                <div className="text-right flex-1 min-w-0 pr-2">
                  <h4 className="text-xs font-extrabold truncate antialiased font-serif">{currentSong?.title || "لا يوجد شريط"}</h4>
                  <p className="text-[9px] text-slate-600 truncate">{currentSong?.artist}</p>
                </div>
                <div className="text-right border-l border-zinc-400/45 pl-2 shrink-0">
                  <span className="text-xs font-bold text-rose-600">A</span>
                  <div className="text-[8px] text-slate-500 leading-none">SIDE</div>
                </div>
              </div>

              {/* Gears and window view */}
              <div className="bg-zinc-950 border border-zinc-700 rounded-xl h-14 relative flex items-center justify-between px-10 overflow-hidden my-2">
                {/* Left gear wheels */}
                <motion.div
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="w-10 h-10 rounded-full border-4 border-zinc-600 bg-zinc-900 relative flex items-center justify-center border-dashed"
                >
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1.5 h-6 bg-zinc-600 rounded-full rotate-45" />
                    <div className="w-1.5 h-6 bg-zinc-600 rounded-full -rotate-45" />
                  </div>
                </motion.div>

                {/* Center view tape material */}
                <div className="absolute inset-x-24 inset-y-3 bg-zinc-900/90 border border-zinc-800 rounded flex items-center justify-center text-rose-500 font-mono text-[10px] select-none">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>

                {/* Right gear wheels */}
                <motion.div
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="w-10 h-10 rounded-full border-4 border-zinc-600 bg-zinc-900 relative flex items-center justify-center border-dashed"
                >
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1.5 h-6 bg-zinc-600 rounded-full rotate-45" />
                    <div className="w-1.5 h-6 bg-zinc-600 rounded-full -rotate-45" />
                  </div>
                </motion.div>
              </div>

              {/* Tape text block details */}
              <div className="flex justify-between items-center text-[9px] text-zinc-500 font-mono px-1">
                <span>90 MINS C-90</span>
                <span>NOISE REDUCTION [ON]</span>
              </div>
            </motion.div>

            {/* EQ & controls row */}
            <div className="mt-4 bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
              {/* Media controls */}
              <div className="flex justify-center items-center gap-4 mb-3">
                <button
                  onClick={handlePrev}
                  className="p-2 text-zinc-400 hover:text-white transition hover:bg-neutral-800/80 rounded-full cursor-pointer"
                  title="السابق"
                >
                  <SkipBack className="w-5 h-5 fill-current" />
                </button>
                <button
                  onClick={togglePlay}
                  className="p-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-full transition shadow-lg shadow-emerald-500/10 cursor-pointer"
                  id="cassette-play-toggle-btn"
                  title={isPlaying ? "إيقاف مؤقت" : "تشغيل"}
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 text-zinc-400 hover:text-white transition hover:bg-neutral-800/80 rounded-full cursor-pointer"
                  title="التالي"
                >
                  <SkipForward className="w-5 h-5 fill-current" />
                </button>
              </div>

              {/* Progress seeker slider */}
              <div className="flex items-center gap-2 mb-2 px-1">
                <span className="text-[9px] text-zinc-500 font-mono">{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="flex-1 accent-emerald-500 bg-zinc-800 rounded-lg h-1 select-none outline-none"
                />
                <span className="text-[9px] text-zinc-500 font-mono">{formatTime(duration)}</span>
              </div>

              {/* Volume details and Equalizer bars */}
              <div className="flex justify-between items-center px-1 pt-1 border-t border-zinc-900">
                {/* Volume bar */}
                <div className="flex items-center gap-1.5 max-w-[100px]">
                  <Volume2 className="w-3.5 h-3.5 text-zinc-500" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-14 accent-emerald-500 bg-zinc-800 h-1 rounded-lg"
                  />
                </div>

                {/* Animated equalizers */}
                <div className="flex gap-0.5 items-end h-6 pb-1 relative pr-1">
                  {eqBars.map((_, i) => {
                    const rndDuration = 0.5 + Math.random() * 0.8;
                    const rndDelay = Math.random() * 0.5;
                    return (
                      <motion.div
                        key={i}
                        animate={isPlaying ? {
                          height: ["2px", `${6 + Math.random() * 18}px`, "2px"]
                        } : { height: "2px" }}
                        transition={{
                          duration: rndDuration,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: rndDelay
                        }}
                        className="w-[3px] bg-emerald-500 rounded-t-sm"
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
