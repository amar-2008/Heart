import React, { useState, useEffect, useRef, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Heart, Play, Pause, ChevronLeft, ChevronRight, 
  Upload, Trash2, Eye, LayoutTemplate, HelpCircle,
  Volume2, VolumeX, ArrowLeft, Coffee, Gift, Compass, HelpCircle as HelpIcon,
  MapPin
} from "lucide-react";

// IndexedDB Helper for Private Photo Storage
interface SavedPhoto {
  id: string;
  dataUrl: string;
  caption: string;
}

const DB_NAME = "loly_magic_db";
const STORE_NAME = "photos";

function initDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function savePhotoToDB(id: string, dataUrl: string, caption: string): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    store.put({ id, dataUrl, caption });
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

async function getPhotosFromDB(): Promise<SavedPhoto[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function deletePhotoFromDB(id: string): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    store.delete(id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

// Default Poetry list representing aesthetic, pure verses for Loly/Alaa
const DEFAULT_POETRY = [
  {
    id: "poetry-1",
    text: "❤️ 𝒩ℯ𝓌 ℒℴ𝓋ℯ ✨\nالخمر يسكر من يعاقر كأسه .. وعيناك خمر بلا كؤوس تسكر",
    image: "https://i.ibb.co/N45sW9f/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-b25d57fdb45c71fe-000001ea99e0.png"
  },
  {
    id: "poetry-2",
    text: "💖 ℳ𝓎 𝒬𝓊ℯℯ𝓃 👑\nومن العيون سواحر لقلوبنا .. سبحان من خلق العيون وأسكرا",
    image: "https://i.ibb.co/ccNP4PP0/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-909d817b9d1d796f-000001ea99e0.png"
  },
  {
    id: "poetry-3",
    text: "💓 𝒷ℯ𝒶𝓊𝓉𝒾𝒻𝓊𝓁 🕊\nوتبني في الفؤاد لك البيوتا .. وأنت مدينتي وأعز دار",
    image: "https://i.ibb.co/Qjkr9Kbb/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-76e1a2d996da809d-000001ea99e0.png"
  },
  {
    id: "poetry-4",
    text: "💘 ℳ𝓎 𝒜𝓃ℊℯ𝓁 🧸\nلولا رجاء لقاء ممتع أمل .. لما صبرت على الأيام والسهر",
    image: "https://i.ibb.co/MxFMxvFj/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-d5214c5f8b97884c-000001ea99e0.png"
  },
  {
    id: "poetry-5",
    text: "💕 ℳ𝓎 ℒ𝒾𝒻ℯ 🌸\nوما كنت ممن يدخل العشق قلبه .. ولكن من يبصر جفونك يعشق",
    image: "https://i.ibb.co/23PkqcT7/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-2969c195e7609339-000001ea99e0.png"
  },
  {
    id: "poetry-6",
    text: "❤️ ℱℴ𝓇ℯ𝓋ℯ𝓇 🔗\nفما غاب عن عيني خيالك لحظة .. وإنك في جوف المسامع نغمة",
    image: "https://i.ibb.co/sJdSdZVt/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-07a91723fa219ba9-000001ea99e0.png"
  },
  {
    id: "poetry-7",
    text: "💕 ℋℯ𝒶𝓇🇹🏠\nيموت الهوى مني إذا ما لقيتها .. ويحيا إذا فارقتها فيعود",
    image: "https://i.ibb.co/8nW5XT9g/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-ede50cc1c1e6a25a-000001ea99e0.png"
  },
  {
    id: "poetry-8",
    text: "💖 𝒮𝓌ℯℯ𝓉𝒽ℯ𝒶𝓇𝓉 🌹\nغازلتها فتبسمت وتلفتت .. فأدارت السحر الحلال بعينها",
    image: "https://i.ibb.co/cXZcpH6T/global-000054e2ea70026d-0000015f-2-000054e2ea70026d-0000000000000001-4c25e237d0a3ab0b-000001ea99e0.png"
  }
];

const FLOATING_EMOJIS = ["❤️", "💖", "🌹", "🌸", "💕", "✨", "🏵️", "🌺", "💝", "💘"];

function FairyParticles() {
  const [particles, setParticles] = useState<{
    id: number;
    char: string;
    left: number;
    size: number;
    delay: number;
    duration: number;
    spin: number;
    drift: number;
    direction: "up" | "down";
  }[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 48 }).map((_, i) => {
      const char = FLOATING_EMOJIS[Math.floor(Math.random() * FLOATING_EMOJIS.length)];
      const direction = i % 2 === 0 ? "up" : "down";
      return {
        id: i,
        char,
        left: Math.random() * 100,
        size: Math.floor(Math.random() * 26) + 16,
        delay: Math.random() * -20, // Negative delay so they are spread out instantly
        duration: Math.floor(Math.random() * 14) + 12,
        spin: Math.floor(Math.random() * 360),
        drift: Math.floor(Math.random() * 100) - 50,
        direction
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" id="fairy-particles-ambient">
      {particles.map((p) => {
        const isUp = p.direction === "up";
        const initialY = isUp ? "105vh" : "-5vh";
        const targetY = isUp ? "-10vh" : "110vh";

        return (
          <motion.div
            key={p.id}
            initial={{ y: initialY, x: `${p.left}vw`, opacity: 0, rotate: p.spin }}
            animate={{
              y: targetY,
              x: [`${p.left}vw`, `${p.left + p.drift / 10}vw`, `${p.left}vw`],
              opacity: [0, 0.95, 0.95, 0],
              rotate: [p.spin, p.spin + (isUp ? 360 : -360), p.spin + (isUp ? 720 : -720)]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear"
}}
            style={{
              position: "absolute",
              fontSize: `${p.size}px`,
              filter: "drop-shadow(0 4px 12px rgba(244,63,94,0.4))",
              willChange: "transform"
            }}
          >
            {p.char}
          </motion.div>
        );
      })}
    </div>
  );
}

interface CrystalBallViewProps {
  onOpenSurprises: () => void;
}

export default function CrystalBallView({ onOpenSurprises }: CrystalBallViewProps) {
  // Phase of application:
  // "loading" -> Dark room with approaching crystal ball (0 to 5 seconds)
  // "ready" -> Crystal ball is pulsing and waiting for click
  // "magic" -> Slideshow active, displaying images and poetry
  const [phase, setPhase] = useState<"loading" | "ready" | "magic">("loading");
  
  // Custom uploaded photos state
  const [customPhotos, setCustomPhotos] = useState<SavedPhoto[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showConfig, setShowConfig] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Love stats and distance
  const senderCity = localStorage.getItem("lb_sender_city") || "كفر الشيخ، مصر";
  const receiverCity = localStorage.getItem("lb_receiver_city") || "عنابة، الجزائر";
  const distance = localStorage.getItem("lb_distance") || "2854";
  const startDate = localStorage.getItem("lb_start_date") || "2024-06-12";

  const [loveDays, setLoveDays] = useState(0);

  useEffect(() => {
    const calculateDays = () => {
      const start = new Date(startDate);
      const now = new Date();
      const diff = Math.max(0, now.getTime() - start.getTime());
      return Math.floor(diff / (1000 * 60 * 60 * 24));
    };
    setLoveDays(calculateDays());
  }, [startDate]);

  // Load photos from IndexedDB
  useEffect(() => {
    getPhotosFromDB().then((photos) => {
      setCustomPhotos(photos);
    });
  }, []);

  // Phase transition: Loading to Ready over 5 seconds
  useEffect(() => {
    if (phase === "loading") {
      const timer = setTimeout(() => {
        setPhase("ready");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Combined slides: Custom photos + Default poetry
  const slides = customPhotos.length > 0 
    ? customPhotos.map((p, index) => ({
        id: p.id,
        text: p.caption || DEFAULT_POETRY[index % DEFAULT_POETRY.length].text,
        image: p.dataUrl
      }))
    : DEFAULT_POETRY;

  // Auto-slide effect every 7 seconds
  useEffect(() => {
    if (phase === "magic" && isPlaying && slides.length > 0) {
      timerRef.current = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      }, 7000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, isPlaying, slides.length]);

  // Robust helper to start music playback when Crystal Ball is clicked
  const startMusicPlayback = () => {
    const audioUrls = [
      "https://s3.aconvert.com/convert/p3r68-cdx67/rp5ut-gusyi.mp3",
      "/wesh_elsaad.mp3",
      "https://download.matb3aa.com/sc/37390/Lil-Elmohamedy---Wesh-Elsaad.mp3",
      "https://download.dndnha.cam/songs/Lil-Elmohamedy---Wesh-Elsaad.mp3",
      "https://albumaty.com/3gp/lil-elmohamedy-wesh-elsaad.mp3"
    ];

    let currentTrackIndex = 0;

    const playTrack = (index: number) => {
      if (index >= audioUrls.length) {
        setAudioError(true);
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const audio = new Audio(audioUrls[index]);
      audio.loop = true;
      audio.volume = 0.55; // Rich ambient volume
      audioRef.current = audio;

      audio.play()
        .then(() => {
          setMusicPlaying(true);
          setAudioError(false);
        })
        .catch((err) => {
          console.warn(`Failed to play track index ${index}, falling back to next...`, err);
          playTrack(index + 1);
        });
    };

    playTrack(0);
  };

  // Keep cleanup of audio on component unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) {
      startMusicPlayback();
      return;
    }
    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setMusicPlaying(true);
      }).catch(() => {
        setAudioError(true);
      });
    }
  };

  // Image Upload handler
  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          const randomIdx = Math.floor(Math.random() * DEFAULT_POETRY.length);
          const defaultText = DEFAULT_POETRY[randomIdx].text;
          const newPhotoId = `photo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          
          await savePhotoToDB(newPhotoId, dataUrl, defaultText);
          const updated = await getPhotosFromDB();
          setCustomPhotos(updated);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const deletePhoto = async (id: string) => {
    await deletePhotoFromDB(id);
    const updated = await getPhotosFromDB();
    setCustomPhotos(updated);
    if (activeSlide >= updated.length && updated.length > 0) {
      setActiveSlide(updated.length - 1);
    }
  };

  const handleUpdateCaption = async (id: string, caption: string) => {
    const photo = customPhotos.find((p) => p.id === id);
    if (photo) {
      await savePhotoToDB(id, photo.dataUrl, caption);
      const updated = await getPhotosFromDB();
      setCustomPhotos(updated);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#030008] text-white overflow-hidden z-50 flex flex-col justify-between items-center" id="magic-dark-chamber">
      
      {/* Background stardust layers & ambient environment pulsing/vibrating with the music beats like an elegant live DJ */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        animate={musicPlaying ? {
          scale: [1, 1.015, 0.99, 1.01, 1],
          rotate: [0, 0.1, -0.1, 0.05, 0],
          x: [0, -1, 1, -0.5, 0],
          y: [0, 0.8, -0.5, 0.5, 0],
        } : {}}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Mystical Floating Stardust Layers */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,15,90,0.18)_0%,rgba(3,0,8,1)_70%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-purple-950/10 to-transparent" />
        
        {/* Ambient background stars */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute w-1 h-1 bg-white rounded-full top-[10%] left-[20%] animate-ping" />
          <div className="absolute w-[1.5px] h-[1.5px] bg-pink-300 rounded-full top-[25%] left-[80%] animate-pulse" />
          <div className="absolute w-1 h-1 bg-cyan-200 rounded-full top-[65%] left-[15%] animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute w-[2px] h-[2px] bg-white rounded-full top-[80%] left-[75%] animate-ping" style={{ animationDelay: "2s" }} />
          <div className="absolute w-0.5 h-0.5 bg-rose-300 rounded-full top-[40%] left-[50%] animate-pulse" style={{ animationDelay: "0.5s" }} />
        </div>

        {/* 3D Flying hearts and falling rose petals motion layer */}
        <FairyParticles />
      </motion.div>

      {/* Header controls inside the dark room */}
      <div className="w-full max-w-7xl mx-auto px-6 py-4 flex justify-between items-center z-20">
        
        {/* Left Side Controls: Empty placeholder since we play automatically now */}
        <div className="flex items-center gap-2">
        </div>

        {/* Right Side Brand: Loly's Name */}
        <div className="text-right flex items-center gap-2">
          <div>
            <h1 className="text-sm font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-amber-200">
              غرفة لولي السحرية 🔮
            </h1>
            <p className="text-[10px] text-zinc-500 font-sans">بوابة العشق والمسافات الملغاة</p>
          </div>
          <Heart className="w-4 h-4 text-rose-500 animate-pulse fill-current" />
        </div>
      </div>

      {/* Main Experience Space */}
      <div className="flex-1 w-full flex flex-col justify-center items-center relative z-10 px-4">
        
        {/* Phase 1: DARK ENTRANCE APPROACHING TIMER (0 to 5s) */}
        {phase === "loading" && (
          <div className="flex flex-col items-center justify-center text-center space-y-8 max-w-md">
            <motion.div
              initial={{ scale: 0.15, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: [0, 0.4, 0.8, 1], rotate: 0 }}
              transition={{ duration: 4.8, ease: "easeOut" }}
              className="relative"
            >
              {/* Approaching wizard crystal ball effect */}
              <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-purple-950 via-indigo-950 to-rose-950 flex items-center justify-center shadow-[0_0_80px_rgba(139,92,246,0.15)] animate-pulse">
                <Sparkles className="w-10 h-10 text-purple-400 animate-spin" style={{ animationDuration: "12s" }} />
              </div>
              <div className="absolute inset-0 bg-transparent rounded-full border-4 border-dotted border-rose-500/15 animate-spin" style={{ animationDuration: "20s" }} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1.5 }}
              className="space-y-2 mt-4"
              dir="rtl"
            >
              <h2 className="text-lg font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-amber-100">
                مرحباً بكِ في قسمكِ الخاص من قلبي...
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm block mx-auto font-sans">
                ندخل الآن غرفةً هادئة تملؤها السكينة، تترقب اقتراب كوكبكِ الساطع لينير دنيانا... دعي البلورة الروحية تتجلى لكِ...
              </p>
              
              {/* Progress bar representing 5 seconds transition helper */}
              <div className="w-36 h-1 bg-zinc-900 rounded-full mx-auto overflow-hidden mt-6">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 4.8, ease: "linear" }}
                  className="h-full bg-gradient-to-r from-rose-500 to-purple-600 shadow-[0_0_8px_rose-500]"
                />
              </div>
            </motion.div>
          </div>
        )}

        {/* Phase 2: CRYSTAL BALL READY TO BE OPENED */}
        {phase === "ready" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center text-center space-y-6 max-w-lg"
            dir="rtl"
          >
            {/* Elegant spacing and dynamic love details before interacting with crystal ball */}
            <div className="flex flex-row items-center gap-4 bg-white/[0.02] border border-white/10 backdrop-blur-md px-6 py-4 rounded-3xl w-full max-w-sm justify-between shadow-xl mb-4 relative overflow-hidden" dir="rtl">
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-rose-500/20 to-transparent" />
              
              {/* Distance Section */}
              <div className="text-right space-y-0.5">
                <span className="text-[9px] text-zinc-500 tracking-wider">مسافة الشوق بين قلبينا</span>
                <span className="text-sm font-bold font-mono text-rose-300 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-rose-400" />
                  {Number(distance).toLocaleString("ar-EG")} كم
                </span>
              </div>

              {/* Heart Pulse Visual Link */}
              <div className="flex flex-col items-center justify-center relative py-1 sm:py-0">
                <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                  <Heart className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
                </div>
              </div>

              {/* Cities */}
              <div className="text-left space-y-0.5">
                <span className="text-[9px] text-zinc-500 tracking-wider">نبضات تعبر القارات</span>
                <span className="text-xs font-bold text-amber-200 block font-sans">
                  {senderCity} ⇄ {receiverCity}
                </span>
              </div>
            </div>

            {/* Pulsing, glorious 3D looking Crystal Ball */}
            <motion.button
              onClick={() => {
                setPhase("magic");
                startMusicPlayback();
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group focus:outline-none cursor-pointer"
              id="magic-crystal-ball-button"
            >
              {/* Outer halos & glows */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-rose-500/30 via-pink-500/20 to-purple-500/30 blur-xl opacity-80 group-hover:opacity-100 animate-pulse transition duration-500" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-400 via-rose-500 to-yellow-300 opacity-20 blur group-hover:opacity-50 transition duration-300" />
              
              {/* The Crystal Ball Sphere container with extreme glossy 3D feeling */}
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-indigo-900/90 via-rose-950/80 to-purple-900/90 relative overflow-hidden flex items-center justify-center shadow-[0_0_100px_rgba(244,63,94,0.4)] border border-pink-500/30">
                
                {/* Glossy sphere reflections */}
                {/* 1. Top light oval reflection */}
                <div className="absolute top-[5%] left-[15%] w-[45%] h-[22%] bg-white/30 rounded-full blur-[2px] rotate-[-15deg] pointer-events-none" />
                {/* 2. Bottom inner shadow ring glow */}
                <div className="absolute inset-3 rounded-full border-t-2 border-l border-white/20 pointer-events-none" />
                {/* 3. Deep center darkness for depth */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(3,0,8,0.7)_90%)] pointer-events-none" />

                {/* Swirling mystical wizard fog inside ball */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/30 via-pink-400/20 to-transparent blur-md"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-8 rounded-full bg-gradient-to-bl from-purple-500/20 via-rose-400/30 to-transparent blur-lg"
                />

                {/* Central shining beating core */}
                <div className="relative z-10 flex flex-col items-center space-y-2">
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <Heart className="w-14 h-14 text-rose-500 fill-current filter drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]" />
                    <Sparkles className="absolute -top-1 -right-2 w-5 h-5 text-yellow-300 animate-spin" style={{ animationDuration: "3s" }} />
                  </motion.div>
                </div>
              </div>

              {/* Mystical Wooden Stand Pedestal */}
              <div className="w-40 h-8 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-950 border border-stone-800/60 rounded-b-2xl mx-auto shadow-2xl relative">
                {/* Gold metal plate details */}
                <div className="absolute top-1 inset-x-8 h-1 bg-gradient-to-r from-amber-600 to-amber-300 opacity-60 rounded-full" />
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-amber-500/40 border border-amber-400/50 shadow-inner flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-white" />
                </div>
              </div>
            </motion.button>

            <div className="space-y-3 mt-4" dir="rtl">
              <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-300 to-yellow-200">
                لقد تبلورت نبضات قلبكِ الشامخ
              </h2>
              <p className="text-xs text-zinc-300 max-w-sm font-sans">
                هذه بلورة لولي الكونية السحرية. انتظرتْ لمستكِ بفارغ الصبر. اضغطي عليها برفق لتفتحي عوالم حبيبكِ والقصائد المنسوجة لعيونك.
              </p>
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-rose-400/80 mt-1 font-mono">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>انقري على البلورة مباشرة لبدء النور</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Phase 3: SLIDESHOW REVEAL (THE FAIRY ORB EFFECT) */}
        {phase === "magic" && slides.length > 0 && (
          <div className="w-full max-w-6xl px-4 flex flex-col items-center">
            
            {/* Horizontal Flex Container for Side Panels + Main Display */}
            <div className="w-full flex flex-col lg:flex-row items-center justify-center lg:gap-14 xl:gap-20 relative">
              
              {/* Right Side Panel: Celestial Scroll of Qualities (Visible on lg+) */}
              <motion.div 
                initial={{ opacity: 0, x: 45 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="hidden lg:flex flex-col w-64 bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-3xl p-5 shadow-2xl relative overflow-hidden self-center"
              >
                {/* Glowing subtle border accent */}
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
                
                <h3 className="text-xs font-bold text-amber-200 mb-4 flex items-center gap-1.5 justify-start text-right">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                  أسرار العشق ونبض الروح
                </h3>
                
                <div className="space-y-4 text-right">
                  <div className="border-r-[3px] border-rose-500/40 pr-3 py-0.5 space-y-1">
                    <span className="text-[10px] text-rose-300 block font-bold tracking-wider">رقة الروح الساحرة</span>
                    <p className="text-[11px] text-zinc-300 leading-relaxed font-sans font-medium">
                      روحكِ يا لولي كالياسمين النادر، تعطر دروب وحكايا أيامي وتملؤها بالنقاء.
                    </p>
                  </div>
                  
                  <div className="border-r-[3px] border-amber-500/40 pr-3 py-0.5 space-y-1">
                    <span className="text-[10px] text-amber-200 block font-bold tracking-wider">بريق عيناكِ الكوني</span>
                    <p className="text-[11px] text-zinc-300 leading-relaxed font-sans font-medium">
                      في عيونكِ الخجولة أرى وطناً دافئاً غامراً بالسلام وبديل كلّ وحشة للغربة.
                    </p>
                  </div>
                  
                  <div className="border-r-[3px] border-purple-500/40 pr-3 py-0.5 space-y-1">
                    <span className="text-[10px] text-purple-300 block font-bold tracking-wider">عهد الوفاء الخالد</span>
                    <p className="text-[11px] text-zinc-300 leading-relaxed font-sans font-medium">
                      عهدٌ محفور في اللب، روحٌ تهفو لروح، مهما امتدّت مسافات الشوق والمدى.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* The Central picture display area which contains the halo & main picture card */}
              <div className="relative flex-1 max-w-[340px] flex flex-col items-center justify-center min-h-[640px] pt-6 pb-24">
                
                {/* Backglow aura */}
                <div className="absolute top-10 w-96 h-96 rounded-full bg-rose-500/5 blur-3xl -z-10 pointer-events-none" />

                {/* The Rising Halo Light Beam / Aura */}
                <div className="absolute bottom-20 w-1 bg-gradient-to-t from-rose-500 via-pink-400/40 to-transparent h-72 blur-[1.5px] opacity-70 pointer-events-none" />
                <div className="absolute bottom-20 w-16 bg-gradient-to-t from-rose-500/10 via-purple-500/5 to-transparent h-72 blur-xl opacity-60 pointer-events-none animate-pulse" />

                {/* Slide content: emergining from the light portal with blur-in effect */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, scale: 0.85, filter: "blur(20px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.9, filter: "blur(15px)" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="w-full max-w-[310px] sm:max-w-[340px] -translate-y-6 bg-white/[0.03] backdrop-blur-md rounded-3xl p-3 sm:p-4 border border-white/10 shadow-[0_12px_45px_rgba(0,0,0,0.6)] flex flex-col justify-between items-center group relative overflow-hidden"
                    dir="rtl"
                  >
                    {/* Decorative glowing edge border */}
                    <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-rose-500/60 to-transparent" />
                    
                     {/* Inner Photo container framed beautiful with glowing soft light (Clicking advances slide) */}
                    <div 
                      onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                      className="w-full aspect-[4/5] sm:aspect-[4/5] md:aspect-[4/5] rounded-2xl overflow-hidden bg-black/60 relative border border-white/5 shadow-inner cursor-pointer hover:border-rose-500/50 transition duration-300 group/img"
                    >
                      
                      {/* The Image */}
                      <img 
                        src={slides[activeSlide].image} 
                        alt="حبيبة عمري لولي" 
                        className="w-full h-full object-contain bg-zinc-950/40 select-none filter group-hover/img:scale-105 transition duration-[4000ms] ease-out" 
                        referrerPolicy="no-referrer"
                      />

                      {/* Aura overlay that fades out on entry */}
                      <motion.div
                        initial={{ opacity: 0.9 }}
                        animate={{ opacity: 0 }}
                        className="absolute inset-0 bg-gradient-to-b from-rose-500/20 via-purple-500/15 to-transparent mix-blend-color-burn pointer-events-none"
                      />

                      {/* Progress tracking indicator dots */}
                      <div className="absolute top-3 right-3 flex gap-1.5 bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                        {slides.map((_, idx) => (
                          <div 
                            key={idx}
                            onClick={() => setActiveSlide(idx)}
                            className={`w-1.5 h-1.5 rounded-full transition cursor-pointer ${
                              idx === activeSlide ? "bg-rose-500 scale-125" : "bg-zinc-500/70 hover:bg-zinc-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Poetic verse under image */}
                    <div className="mt-4 text-center px-1">
                      <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-amber-200 font-serif text-xs sm:text-sm md:text-sm leading-relaxed whitespace-pre-line text-center filter drop-shadow-[0_1.5px_4px_rgba(0,0,0,0.9)] selection:bg-rose-600 font-bold"
                      >
                        {slides[activeSlide].text}
                      </motion.p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* The Wizard Crystal Ball below the photo, sending the halo light to it */}
                <div className="absolute bottom-[-10px] flex flex-col items-center scale-75 cursor-pointer" onClick={() => setIsPlaying(!isPlaying)}>
                  {/* 3D Orb representing generator of this magic glow */}
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-purple-800 animate-pulse relative flex items-center justify-center shadow-[0_0_50px_rgba(244,63,94,0.5)]">
                    <div className="absolute top-[4%] left-[10%] w-[40%] h-[20%] bg-white/40 rounded-full blur-[1px] rotate-[-15deg]" />
                    <Heart className="w-5 h-5 text-white animate-ping fill-current" />
                  </div>
                  <div className="w-16 h-3 bg-stone-900 rounded-full border border-stone-800 mt-0.5" />
                  <span className="text-[9px] text-zinc-500 mt-1 font-mono tracking-widest uppercase">
                    {isPlaying ? "اضغطي لإيقاف العرض" : "اضغطي لإطلاق العرض"}
                  </span>
                </div>
              </div>

              {/* Left Side Panel: Poetic Gems (Visible on lg+) */}
              <motion.div 
                initial={{ opacity: 0, x: -45 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="hidden lg:flex flex-col w-64 bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-3xl p-5 shadow-2xl relative overflow-hidden self-center text-right"
              >
                {/* Glowing subtle border accent */}
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-rose-400/40 to-transparent" />
                
                <h3 className="text-xs font-bold text-rose-300 mb-4 flex items-center gap-1.5 justify-start">
                  <Heart className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                  أبيات الهُيام والشوق لملكتي
                </h3>
                
                <div className="space-y-3.5">
                  <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-3 hover:bg-white/[0.03] transition duration-300">
                    <p className="text-[11px] text-amber-100/90 leading-relaxed font-serif italic whitespace-pre-line text-center">
                      "كُلما زادتْ خُطانا هُنيةً
                      عادتْ قلوبنا بالهيامِ تُجيبُ"
                    </p>
                  </div>
                  
                  <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-3 hover:bg-white/[0.03] transition duration-300">
                    <p className="text-[11px] text-rose-200/90 leading-relaxed font-serif italic whitespace-pre-line text-center">
                      "لو كان للمَسافاتِ صوتٌ لسمِعتِ
                      نبض قلبي باسم لولي يهتِفُ"
                    </p>
                  </div>
                  
                  <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-3 hover:bg-white/[0.03] transition duration-300">
                    <p className="text-[11px] text-purple-200/90 leading-relaxed font-serif italic whitespace-pre-line text-center">
                      "يا لولي يا شمس دروب الهوى
                      أنتِ الضياء إذا الظلامُ يطوفُ"
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Main Interactive Slideshow Controls */}
            <div className="flex items-center justify-center gap-4 mt-6 z-20">
              <button
                onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                className="p-3 rounded-full bg-white/5 border border-white/15 hover:bg-white/15 hover:border-white/30 text-white transition active:scale-95 cursor-pointer"
                title="القصيدة السابقة"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-5 py-2.5 rounded-full bg-rose-600/95 hover:bg-rose-600 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-rose-950 active:scale-95 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>وقوف مؤقت لـ لولي</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>تشغيل اللحظات السحرية</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                className="p-3 rounded-full bg-white/5 border border-white/15 hover:bg-white/15 hover:border-white/30 text-white transition active:scale-95 cursor-pointer"
                title="القصيدة التالية"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            {/* Glowing countdown bar mapping the 7 seconds interval */}
            {isPlaying && (
              <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mt-4">
                <motion.div
                  key={`${activeSlide}-${isPlaying}`}
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 7, ease: "linear" }}
                  className="h-full bg-rose-500 shadow-[0_0_4px_rose-500]"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Bottom Navigation to access the list of surprises built earlier */}
      <div className="w-full max-w-xl mx-auto px-6 py-6 z-20 flex flex-col items-center gap-3">
        <p className="text-[10px] text-zinc-500 font-sans text-center">
          هناك مفاجآت ورسائل حب مخبأة أخرى كتبها لكِ حبيبكِ المخلص
        </p>
        
        <button
          onClick={onOpenSurprises}
          className="w-full max-w-xs py-3.5 px-6 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-black shadow-lg shadow-rose-950/50 flex items-center justify-center gap-2 group transition active:scale-95 border border-rose-400/40 cursor-pointer"
          id="reveal-surprises-btn"
        >
          <Compass className="w-4.5 h-4.5 group-hover:rotate-12 transition duration-300" />
          <span>افتحي صندوق الذكريات ومؤشر المسافة (باقي المفاجآت) 💖</span>
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition duration-150" />
        </button>
      </div>

      {/* Slide-out Configuration / Developer Upload Drawer */}
      <AnimatePresence>
        {showConfig && (
          <motion.div 
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-zinc-950 border-t border-rose-500/20 rounded-t-[2.5rem] z-50 overflow-y-auto shadow-2xl p-6 sm:p-8"
            dir="rtl"
          >
            {/* Header of Config drawer */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
              <div className="text-right">
                <h3 className="text-base font-black text-rose-300 flex items-center gap-1.5">
                  <Upload className="w-5 h-5 text-rose-500" />
                  <span>لوحة تحكم معشوق لولي (تعديل صور آلاء الخاصة)</span>
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  هنا لتخصيص الصور والقصائد. سيتم حفظها محلياً بأمان تام على متصفح لولي لتعرض بداخل بلوريتها.
                </p>
              </div>

              <button
                onClick={() => setShowConfig(false)}
                className="px-3.5 py-1.5 text-xs bg-zinc-900 border border-white/10 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
              >
                إغلاق اللوحة
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Box 1: File Uploader Widget */}
              <div className="space-y-4">
                <div className="bg-zinc-900/50 border border-dashed border-rose-500/30 rounded-2xl p-6 text-center hover:bg-zinc-900 transition flex flex-col items-center">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    id="file-upload-input"
                    className="hidden"
                  />
                  <label htmlFor="file-upload-input" className="cursor-pointer flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400 mb-2">
                      <Upload className="w-6 h-6 animate-bounce" />
                    </div>
                    <span className="text-xs font-bold text-white">اختر صور آلاء (الـ 10 صور التي تملكها)</span>
                    <span className="text-[10px] text-zinc-500">يدعم صيغ JPG, PNG, WEBP والرفع المتعدد مباشرة</span>
                  </label>
                </div>

                <div className="bg-rose-500/5 p-4 rounded-xl border border-rose-500/10 text-right space-y-2">
                  <h4 className="text-xs font-bold text-amber-200">نصيحة رومانسية من الحبيب:</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                    يمكنك رفع الـ 10 صور الرائعة للجميلة ألاء دفعة واحدة! ستظهر فوراً في دورة العرض بالبلورة السحرية، تخرج بروعة من هالة النور والدمج المموه مع الكلام الحلو.
                  </p>
                </div>
              </div>

              {/* Box 2: Current List of Custom Images with custom poetry editor */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-zinc-300">الصور الحالية المرفوعة ({customPhotos.length} صور)</h4>
                
                {customPhotos.length === 0 ? (
                  <div className="text-center py-10 bg-zinc-900/20 border border-white/5 rounded-2xl">
                    <LayoutTemplate className="w-8 h-8 text-zinc-600 block mx-auto mb-2" />
                    <p className="text-xs text-zinc-500">لا يوجد صور مرفوعة حالياً. البلورة تعرض النماذج الخرافية الافتراضية مع القصائد.</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                    {customPhotos.map((photo, index) => (
                      <div key={photo.id} className="bg-zinc-900 p-3 rounded-xl border border-white/5 flex gap-3 items-center">
                        <img 
                          src={photo.dataUrl} 
                          alt="مستعرض" 
                          className="w-12 h-16 object-cover rounded-lg border border-white/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 text-right space-y-1">
                          <label className="text-[10px] text-rose-300 font-bold">بيت الشعر المرافق للمشهد #{index + 1}:</label>
                          <textarea
                            value={photo.caption}
                            onChange={(e) => handleUpdateCaption(photo.id, e.target.value)}
                            rows={2}
                            className="w-full text-xs bg-black/60 border border-white/10 rounded-lg p-1.5 text-zinc-200 resize-none outline-none focus:border-rose-500 font-serif"
                            placeholder="اكتب شعر أو عبارات غزل تظهر مع الصورة..."
                          />
                        </div>
                        <button
                          onClick={() => deletePhoto(photo.id)}
                          className="p-2 text-zinc-500 hover:text-red-400 transition cursor-pointer"
                          title="احذف الصورة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>



    </div>
  );
}
