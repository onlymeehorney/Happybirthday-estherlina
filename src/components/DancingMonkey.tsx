import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, Cake, GraduationCap, Flame, Volume2 } from 'lucide-react';

interface DancingMonkeyProps {
  onMonkeyClick?: () => void;
}

const FUNNY_ESTHERLINA_QUOTES = [
  "¡Uh Uh Ah Ah! ¡Hoy se bebe y se come plátano Estherlina! 🍌🍺",
  "¡Estherlina, eres la mismísima REINA de la jungla fiestera! 👑🐒",
  "¿Cuántos años cumplimos, Estherlina? ¡No importa, los simios no envejecen! 🥳",
  "¡Oye Estherlina, saca la salsa salsa, mi colita se mueve sola! 💃🐒",
  "¡FELIZ CUMPLEAÑOS ESTHERLINA! Que lluevan las bananas de oro! ✨🍌",
  "¡Sube el volumen Estherlina, este ritmo de simio está de locura! 🎵🔥",
  "¿Un año más sabia, o un año más simio? ¡Definitivamente más Swag! 😎🚀",
  "¡Atención selva completa! Estherlina está pagando la ronda de cocos! 🥥🍹"
];

const OUTFITS = [
  { id: 'standard', name: '🐵 Clásico', partyHat: '#FF0055', accent: '#00FFE0' },
  { id: 'swag', name: '😎 Swag (Gafas)', partyHat: '#00FF66', sunglasses: true, goldChain: true },
  { id: 'disco', name: '🕺 Disco Afro', partyHat: '#AA00FF', afro: true, glitter: true },
  { id: 'birthday-king', name: '👑 Reina Estherlina', crown: true, partyHat: '#FFD700' }
];

export function DancingMonkey({ onMonkeyClick }: DancingMonkeyProps) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [activeOutfit, setActiveOutfit] = useState(OUTFITS[0]);
  const [danceType, setDanceType] = useState<'crazy' | 'wiggle' | 'bounce'>('bounce');
  const [bananaCount, setBananaCount] = useState(0);
  const [customSpin, setCustomSpin] = useState(false);

  useEffect(() => {
    // Rotate funny comments every 4.5 seconds
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % FUNNY_ESTHERLINA_QUOTES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleMonkeyClickAction = () => {
    setCustomSpin(true);
    setBananaCount((prev) => prev + 1);
    
    // Choose a random dance type on click
    const types: ('crazy' | 'wiggle' | 'bounce')[] = ['crazy', 'wiggle', 'bounce'];
    const randomType = types[Math.floor(Math.random() * types.length)];
    setDanceType(randomType);

    // Pick a new random quote
    setQuoteIndex(Math.floor(Math.random() * FUNNY_ESTHERLINA_QUOTES.length));

    if (onMonkeyClick) {
      onMonkeyClick();
    }

    // Reset spin
    setTimeout(() => {
      setCustomSpin(false);
    }, 800);
  };

  const getMonkeyDanceAnimation = () => {
    if (customSpin) {
      return {
        rotate: [0, 360],
        scale: [1, 1.25, 1],
        transition: { duration: 0.6, ease: "easeInOut" }
      };
    }

    switch (danceType) {
      case 'crazy':
        return {
          y: [0, -40, 0, -30, 0],
          x: [0, 20, -20, 15, 0],
          rotate: [0, 8, -8, 12, 0],
          skewX: [0, 10, -10, 5, 0],
          transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" }
        };
      case 'wiggle':
        return {
          rotate: [5, -5, 5, -5, 5],
          x: [-15, 15, -15, 15, -15],
          scaleY: [1, 0.95, 1.05, 0.95, 1],
          transition: { repeat: Infinity, duration: 1.5, ease: "linear" }
        };
      case 'bounce':
      default:
        return {
          y: [0, -25, 0],
          scaleY: [1, 0.9, 1.05, 1],
          scaleX: [1, 1.05, 0.95, 1],
          transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut" }
        };
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 select-none relative w-full max-w-md mx-auto z-10">
      
      {/* 👑 Glow/Pulse Aura */}
      <div className="absolute w-72 h-72 bg-gradient-to-tr from-pink-500/10 via-yellow-500/10 to-blue-500/10 rounded-full blur-2xl animate-pulse -z-10" />

      {/* 💥 ESTHERLINA NAME DISPLAY above head */}
      <div className="text-center mb-6 relative">
        <motion.h1
          id="estherlina-title-header"
          className="text-5xl md:text-7xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-500 to-indigo-400 drop-shadow-[0_4px_12px_rgba(255,100,200,0.5)] uppercase italic font-sans"
          animate={{
            scale: [1, 1.08, 0.95, 1.08, 1],
            rotate: [-2, 2, -2, 2, -2],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
            ease: "easeInOut"
          }}
        >
          👑 ESTHERLINA 👑
        </motion.h1>

        {/* Floating party badges right above the name */}
        <div className="flex justify-center gap-2 mt-2">
          <motion.span 
            className="bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md uppercase"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          >
            <Sparkles className="w-3 h-3" /> ¡FIESTA!
          </motion.span>
          <motion.span 
            className="bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md uppercase"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.2, delay: 0.3 }}
          >
            <Trophy className="w-3 h-3" /> CUMPLEAÑERO
          </motion.span>
        </div>
      </div>

      {/* 💬 Bubble dialogue */}
      <div className="h-20 w-full flex items-center justify-center mb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={quoteIndex}
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -15 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="bg-white/90 backdrop-blur text-gray-800 font-bold border-4 border-yellow-400 rounded-2xl px-5 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.25)] text-center max-w-xs relative text-sm md:text-base cursor-pointer"
            onClick={handleMonkeyClickAction}
          >
            {/* Triangular pointer */}
            <div className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[14px] border-t-yellow-400" />
            <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[12px] border-t-white" />
            <p className="line-clamp-2">{FUNNY_ESTHERLINA_QUOTES[quoteIndex]}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 🐵 MONKEY BODY (ANIMATED SVG) */}
      <motion.div
        id="monkey-interactive-svg"
        className="w-56 h-56 md:w-64 md:h-64 cursor-pointer relative"
        animate={getMonkeyDanceAnimation()}
        onClick={handleMonkeyClickAction}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.90 }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DEFINITIONS (Gradients and Masks) */}
          <defs>
            <radialGradient id="skinGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffd8b3" />
              <stop offset="100%" stopColor="#e2ae85" />
            </radialGradient>
            <radialGradient id="furGrad" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#8c5836" />
              <stop offset="80%" stopColor="#553015" />
              <stop offset="100%" stopColor="#3d1f0b" />
            </radialGradient>
            <linearGradient id="hatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff007f" />
              <stop offset="50%" stopColor="#ffea00" />
              <stop offset="100%" stopColor="#00ffee" />
            </linearGradient>
            <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF275" />
              <stop offset="70%" stopColor="#FFC300" />
              <stop offset="100%" stopColor="#C70039" />
            </radialGradient>
          </defs>

          {/* TAIL (Swinging) */}
          <g>
            <path
              d="M38,72 Q20,85 10,75 Q3,65 14,55 Q20,50 25,58"
              fill="none"
              stroke="url(#furGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              className="origin-[35px_70px] animate-[bounce_2s_infinite_ease-in-out]"
            />
          </g>

          {/* LEGS (Alternating hops) */}
          {/* Left foot */}
          <ellipse
            cx="40"
            cy="84"
            rx="6"
            ry="4"
            fill="url(#furGrad)"
            className="origin-center animate-[pulse_0.4s_infinite_alternate]"
          />
          {/* Right foot */}
          <ellipse
            cx="60"
            cy="84"
            rx="6"
            ry="4"
            fill="url(#furGrad)"
            className="origin-center animate-[pulse_0.4s_infinite_alternate_0.2s]"
          />

          {/* ARMS (Moving wildly) */}
          {/* Left Arm and Hand */}
          <path
            d="M35,60 C20,55 12,40 18,30"
            fill="none"
            stroke="url(#furGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            className="origin-[32px_55px] animate-[wiggle_0.5s_infinite_alternate]"
          />
          <circle cx="18" cy="30" r="3.5" fill="url(#skinGrad)" />

          {/* Right Arm and Hand */}
          <path
            d="M65,60 C80,55 88,40 82,30"
            fill="none"
            stroke="url(#furGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            className="origin-[68px_55px] animate-[wiggle_0.5s_infinite_alternate_0.25s]"
          />
          <circle cx="82" cy="30" r="3.5" fill="url(#skinGrad)" />

          {/* TORSO / BODY */}
          <ellipse cx="50" cy="68" rx="16" ry="18" fill="url(#furGrad)" />
          {/* Cute Belly */}
          <ellipse cx="50" cy="71" rx="11" ry="11" fill="url(#skinGrad)" />
          <circle cx="50" cy="74" r="1.2" fill="#8c5836" opacity="0.4" /> {/* belly button */}

          {/* GOLD CHAIN (OUTFIT: SWAG) */}
          {activeOutfit.goldChain && (
            <g>
              <path d="M38,58 Q50,66 62,58" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" />
              <circle cx="50" cy="65" r="4" fill="url(#goldGrad)" className="animate-bounce" />
              {/* Dollar Sign inside pendant */}
              <text x="50" y="67" fontSize="5" fontWeight="black" fill="#3a1c00" textAnchor="middle" scale="0.8">$</text>
            </g>
          )}

          {/* DISCO GLITTER BODY (OUTFIT: DISCO) */}
          {activeOutfit.glitter && (
            <g opacity="0.6">
              <circle cx="42" cy="64" r="1.5" fill="#FFF" className="animate-ping" />
              <circle cx="58" cy="72" r="1.5" fill="#FFF" className="animate-ping" />
              <polygon points="53,62 55,65 58,65 56,67 57,70 53,68" fill="#FF0" />
            </g>
          )}

          {/* EARS */}
          {/* Left Ear */}
          <g>
            <circle cx="31" cy="45" r="7.5" fill="url(#furGrad)" />
            <circle cx="31" cy="45" r="4.5" fill="url(#skinGrad)" />
          </g>
          {/* Right Ear */}
          <g>
            <circle cx="69" cy="45" r="7.5" fill="url(#furGrad)" />
            <circle cx="69" cy="45" r="4.5" fill="url(#skinGrad)" />
          </g>

          {/* MONKEY HEAD */}
          <circle cx="50" cy="45" r="18" fill="url(#furGrad)" />

          {/* DISCO AFRO (OUTFIT: DISCO) */}
          {activeOutfit.afro && (
            <g>
              <circle cx="50" cy="31" r="14" fill="#111" />
              <circle cx="40" cy="32" r="10" fill="#111" />
              <circle cx="60" cy="32" r="10" fill="#111" />
              <circle cx="43" cy="27" r="10" fill="#222" />
              <circle cx="57" cy="27" r="10" fill="#222" />
              <circle cx="50" cy="24" r="11" fill="#333" />
            </g>
          )}

          {/* CROWN (OUTFIT: BIRTHDAY KING) */}
          {activeOutfit.crown && (
            <g>
              <polygon
                points="35,26 40,34 50,22 60,34 65,26 60,37 40,37"
                fill="url(#goldGrad)"
                stroke="#B8860B"
                strokeWidth="0.5"
              />
              <circle cx="35" cy="26" r="1.5" fill="#ff007f" />
              <circle cx="50" cy="22" r="1.5" fill="#00ffee" />
              <circle cx="65" cy="26" r="1.5" fill="#e0115f" />
              <rect x="42" y="35" width="16" height="2" fill="#ff124f" rx="0.5" />
            </g>
          )}

          {/* FACE SKIN MASK */}
          <ellipse cx="44" cy="47" rx="8" ry="9" fill="url(#skinGrad)" />
          <ellipse cx="56" cy="47" rx="8" ry="9" fill="url(#skinGrad)" />
          <ellipse cx="50" cy="51" rx="12" ry="7" fill="url(#skinGrad)" />

          {/* EYE DETAILS */}
          {/* Left Eye */}
          <ellipse cx="44" cy="44" rx="3.5" ry="4.5" fill="#ffffff" />
          <circle cx="45" cy="44" r="2" fill="#3d1f0b" />
          <circle cx="46" cy="43.2" r="0.8" fill="#ffffff" /> {/* sparkle */}

          {/* Right Eye */}
          <ellipse cx="56" cy="44" rx="3.5" ry="4.5" fill="#ffffff" />
          <circle cx="55" cy="44" r="2" fill="#3d1f0b" />
          <circle cx="54" cy="43.2" r="0.8" fill="#ffffff" /> {/* sparkle */}

          {/* SUNGLASSES (OUTFIT: SWAG) */}
          {activeOutfit.sunglasses && (
            <g>
              {/* Left Lens */}
              <polygon points="36,41 49,41 47,48 38,48" fill="#111" rx="1" />
              <line x1="39" y1="42" x2="43" y2="46" stroke="#fff" strokeWidth="0.8" opacity="0.6" />
              {/* Right Lens */}
              <polygon points="51,41 64,41 62,48 53,48" fill="#111" rx="1" />
              <line x1="54" y1="42" x2="58" y2="46" stroke="#fff" strokeWidth="0.8" opacity="0.6" />
              {/* Frame bridge */}
              <rect x="47" y="42" width="6" height="2" fill="#222" />
            </g>
          )}

          {/* HAPPY MOUTH AND RED CHEEKS */}
          <path d="M43,51 Q50,58 57,51" fill="none" stroke="#68310b" strokeWidth="2" strokeLinecap="round" />
          {/* Red blushing cheeks */}
          <ellipse cx="38" cy="49.5" rx="2" ry="1.2" fill="#ff4d4d" opacity="0.6" />
          <ellipse cx="62" cy="49.5" rx="2" ry="1.2" fill="#ff4d4d" opacity="0.6" />

          {/* NOSE */}
          <ellipse cx="50" cy="49" rx="1.8" ry="1.0" fill="#5c3821" />

          {/* PARTY HAT (IF NOT EXPLICITLY REPLACED BY OTHER HEADWEAR, OR SHOW ALONGSIDE) */}
          {!activeOutfit.crown && !activeOutfit.afro && (
            <g>
              <polygon
                points="50,14 41,29 59,29"
                fill="url(#hatGrad)"
                stroke="#FFF"
                strokeWidth="1"
              />
              {/* Spiral lines on party hat */}
              <path d="M44,25 Q50,23 54,23" fill="none" stroke="#FFF" strokeWidth="0.8" />
              <path d="M46,20 Q50,21 52,18" fill="none" stroke="#FFF" strokeWidth="0.8" />
              {/* Pompom on top */}
              <circle cx="50" cy="13" r="3" fill="#ff00da" className="animate-bounce" />
            </g>
          )}
        </svg>

        {/* Banana Throwing Hit Visualizer */}
        {bananaCount > 0 && (
          <motion.div
            key={bananaCount}
            initial={{ scale: 0.2, rotate: 0 }}
            animate={{ scale: [1, 1.4, 0], y: [-20, -70], rotate: 45 }}
            transition={{ duration: 0.6 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 text-2xl"
          >
            🍌
          </motion.div>
        )}
      </motion.div>

      {/* 👕 Monkey Custom Outfitter and Dance Control Panel */}
      <div className="w-full mt-6 bg-slate-900/60 backdrop-blur rounded-xl p-3 border border-yellow-400/30 flex flex-col gap-3 shadow-lg text-white">
        <h3 className="text-xs font-mono tracking-wider text-yellow-300 text-center font-bold flex items-center justify-center gap-2">
          ⚡ PERSONALIZA EL SIMIO DE ESTHERLINA ⚡
        </h3>

        {/* Outfits selection row */}
        <div className="grid grid-cols-2 gap-2">
          {OUTFITS.map((o) => (
            <button
               id={`outfit-btn-${o.id}`}
               key={o.id}
               onClick={() => setActiveOutfit(o)}
               className={`text-xs font-bold py-1.5 px-3 rounded-lg border transition duration-200 cursor-pointer text-left flex items-center justify-between ${
                 activeOutfit.id === o.id
                   ? 'bg-yellow-400 text-black border-yellow-500 shadow-lg'
                   : 'bg-black/40 border-slate-700 hover:bg-black/60 hover:text-yellow-300'
               }`}
            >
              <span>{o.name}</span>
              {activeOutfit.id === o.id && <Sparkles className="w-3.5 h-3.5 animate-spin" />}
            </button>
          ))}
        </div>

        {/* Change dance styles */}
        <div className="flex items-center justify-between gap-2 border-t border-slate-700/60 pt-2.5">
          <span className="text-[10px] font-mono font-bold text-slate-400">BAILE:</span>
          <div className="flex gap-1.5 flex-1 justify-end">
            {(['bounce', 'wiggle', 'crazy'] as const).map((t) => (
              <button
                id={`dance-style-${t}`}
                key={t}
                onClick={() => setDanceType(t)}
                className={`text-[10px] uppercase font-mono font-bold px-2 py-1 rounded transition duration-200 cursor-pointer ${
                  danceType === t
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Monkey Stats indicator */}
        <div className="flex justify-between items-center text-[10px] font-mono border-t border-slate-700/60 pt-2 text-slate-400">
          <span>PLÁTANOS COMIDOS:</span>
          <span className="font-bold text-yellow-300 animate-pulse">{bananaCount} 🍌</span>
        </div>
      </div>
    </div>
  );
}
