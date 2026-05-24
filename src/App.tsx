/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Flame, 
  Gift, 
  Smile, 
  PartyPopper, 
  Info,
  RotateCw,
  Zap,
  Music,
  Heart,
  Cake
} from 'lucide-react';
import { soundSystem } from './utils/audio';
import { FireworksCanvas, FireworksHandle } from './components/FireworksCanvas';
import { DancingMonkey } from './components/DancingMonkey';
import { EmojiRain } from './components/EmojiRain';

export default function App() {
  const [hasOpenedSurprise, setHasOpenedSurprise] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<'sounds' | 'card'>('sounds');
  const [giftShaking, setGiftShaking] = useState(true);
  const fireworksRef = useRef<FireworksHandle>(null);

  // Auto-shake the gift periodicially
  useEffect(() => {
    if (hasOpenedSurprise) return;
    const interval = setInterval(() => {
      setGiftShaking(true);
      setTimeout(() => setGiftShaking(false), 800);
    }, 2800);
    return () => clearInterval(interval);
  }, [hasOpenedSurprise]);

  const handleOpenSurprise = () => {
    setHasOpenedSurprise(true);
    
    // Play opening sounds
    setTimeout(() => {
      soundSystem.playExplosionSound();
      soundSystem.playTrumpetFanfare();
    }, 100);

    // Start lovely upbeat background birthday tune
    setTimeout(() => {
      soundSystem.playBirthdaySongSong();
      setIsMusicPlaying(true);
    }, 800);

    // Fire continuous initial fireworks at random points inside frame
    setTimeout(() => {
      if (fireworksRef.current) {
        const width = window.innerWidth;
        const height = window.innerHeight;
        // Big opening sequence
        fireworksRef.current.spawnExplosion(width * 0.5, height * 0.4, 70);
        setTimeout(() => fireworksRef.current?.spawnExplosion(width * 0.25, height * 0.3, 50), 300);
        setTimeout(() => fireworksRef.current?.spawnExplosion(width * 0.75, height * 0.35, 50), 600);
        setTimeout(() => fireworksRef.current?.spawnExplosion(width * 0.5, height * 0.5, 60), 900);
      }
    }, 500);
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      soundSystem.stopBirthdaySong();
      setIsMusicPlaying(false);
    } else {
      soundSystem.playBirthdaySongSong();
      setIsMusicPlaying(true);
    }
  };

  const handleManualFirework = () => {
    if (fireworksRef.current) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const randomX = Math.random() * (width - 200) + 100;
      const randomY = Math.random() * (height * 0.5) + height * 0.15;
      
      fireworksRef.current.spawnExplosion(randomX, randomY, 50);
      soundSystem.playExplosionSound();
    }
  };

  // Sound effects with custom fun cues
  const playSfx = (type: 'monkey' | 'trumpet' | 'laser' | 'applause' | 'slide') => {
    switch (type) {
      case 'monkey':
        soundSystem.playMonkeySound();
        break;
      case 'trumpet':
        soundSystem.playTrumpetFanfare();
        break;
      case 'laser':
        soundSystem.playLaserZap();
        break;
      case 'applause':
        soundSystem.playApplause();
        break;
      case 'slide':
        soundSystem.playSlideWhistle();
        break;
    }
  };

  return (
    <div id="app-root-container" className="relative min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white overflow-x-hidden font-sans flex flex-col justify-between">
      
      {/* 🎆 Geometric Balance Sparkle & Blur Layers */}
      <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-yellow-300 opacity-40 blur-3xl pointer-events-none -z-20" />
      <div className="absolute top-40 right-20 w-64 h-64 rounded-full bg-cyan-300 opacity-30 blur-[80px] pointer-events-none -z-20" />
      <div className="absolute bottom-20 left-1/4 w-80 h-80 rounded-full bg-pink-400 opacity-20 blur-[120px] pointer-events-none -z-20" />

      {/* Background Geometric Sprinkle Lines */}
      <div className="absolute top-1/4 right-1/4 flex gap-1.5 pointer-events-none opacity-40 -z-20">
        <div className="w-2.5 h-12 bg-yellow-200 rounded-full rotate-45"></div>
        <div className="w-2.5 h-12 bg-yellow-200 rounded-full -rotate-45"></div>
      </div>
      <div className="absolute bottom-1/3 left-1/4 flex gap-1.5 transform scale-75 pointer-events-none opacity-40 -z-20">
        <div className="w-2.5 h-12 bg-cyan-200 rounded-full rotate-12"></div>
        <div className="w-2.5 h-12 bg-cyan-200 rounded-full -rotate-12"></div>
      </div>

      {/* 🎆 Dynamic Interactive Fireworks Canvas Layer */}
      <FireworksCanvas ref={fireworksRef} />

      {/* 🎈 Ambient Emoji Celebration floating on top */}
      <EmojiRain />

      {/* --- HEADER --- */}
      <header className="w-full py-4 px-6 border-b border-white/10 bg-black/15 backdrop-blur-md flex justify-between items-center z-25 relative">
        <div className="flex items-center gap-2">
          <PartyPopper className="w-6 h-6 text-yellow-300 animate-spin" />
          <span className="font-bold tracking-wider text-sm md:text-base text-yellow-300 font-mono">
            ESTHERLINA BIRTHDAY EXPRESS v3.5
          </span>
        </div>
        
        {hasOpenedSurprise && (
          <div className="flex items-center gap-2">
            {/* Ambient Music Control Header Quick Toggle */}
            <button
              id="header-music-toggle"
              onClick={handleToggleMusic}
              className={`p-2 rounded-full cursor-pointer transition duration-300 flex items-center justify-center ${
                isMusicPlaying 
                  ? 'bg-yellow-400 text-black shadow-lg animate-pulse' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
              title={isMusicPlaying ? "Pausar música" : "Reproducir música cumpleañera"}
            >
              {isMusicPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        )}
      </header>

      {/* --- MAIN PAGE VIEW CONTENT --- */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 md:py-10 flex flex-col items-center justify-center z-10 relative">
        <AnimatePresence mode="wait">
          {!hasOpenedSurprise ? (
            
            /* ================= VIEW 1: CLOSED SURPRISE GIFT ================= */
            <motion.div
              key="closed-surprise"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
              className="flex flex-col items-center text-center max-w-lg mx-auto p-4"
            >
              {/* Geometric Balance Header Section */}
              <div className="z-10 text-center mb-4">
                <p className="text-yellow-300 font-extrabold text-lg md:text-2xl tracking-[0.35em] mb-4 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
                  Hoy es un día especial
                </p>
                <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter transform -rotate-3 text-white drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)] mb-3">
                  ¡FELIZ <span className="text-yellow-300">CUMPLE!</span>
                </h1>
                <div className="bg-white text-indigo-950 font-black text-3xl md:text-4xl px-8 py-2.5 rounded-2xl mb-4 shadow-2xl inline-block transform hover:scale-110 transition-transform cursor-default border-4 border-indigo-900">
                  ESTHERLINA
                </div>
              </div>
              
              <p className="text-sm md:text-base text-yellow-100 mb-8 max-w-sm font-semibold">
                Un simio muy especial y fiestero preparó algo épico para ti. ¡Haz clic abajo para revelar la sorpresa cumpleañera!
              </p>

              <div className="flex flex-col items-center gap-8">
                {/* 🎁 SHAKING INTERACTIVE REVEAL PRESENT */}
                <motion.div
                  id="surprise-gift-box"
                  className="cursor-pointer relative group flex justify-center items-center py-2"
                  onClick={handleOpenSurprise}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  animate={giftShaking ? {
                    rotate: [0, -7, 7, -7, 7, -4, 4, 0],
                    y: [0, -10, 0, -8, 0],
                  } : {}}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <div className="absolute inset-0 bg-yellow-300/35 rounded-full blur-3xl group-hover:bg-yellow-300/50 transition duration-500 -z-10 w-48 h-48 mx-auto" />
                  <div className="relative w-44 h-44 bg-gradient-to-tr from-pink-500 to-pink-600 rounded-3xl shadow-[0_20px_50px_rgba(219,39,119,0.5)] flex flex-col justify-center items-center border-[6px] border-yellow-300 hover:border-white transition-all duration-300">
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-7 bg-yellow-400/80" />
                    <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-7 bg-yellow-400/80" />
                    <div className="absolute top-[-20px] w-16 h-10 bg-yellow-305 border-[5px] border-amber-400 rounded-full flex justify-between px-2.5 shadow-md">
                      <div className="w-5 h-5 rounded-full bg-pink-600 self-center" />
                      <div className="w-5 h-5 rounded-full bg-pink-600 self-center" />
                    </div>
                    <Gift className="w-16 h-16 text-white stroke-[2.5] drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)] z-10 animate-bounce" />
                    <span className="absolute bottom-2.5 font-mono text-[10px] text-yellow-250 font-extrabold tracking-widest z-10">
                      DE: TU SIMIO 🐒 (SÚPER COCO)
                    </span>
                  </div>
                </motion.div>

                {/* Chunky Brutalist Geometric Balance Button to trigger open! */}
                <button 
                  id="chunky-reveal-surprise-btn"
                  onClick={handleOpenSurprise}
                  className="bg-yellow-400 text-black text-2xl md:text-3xl font-black py-5 px-10 rounded-[2rem] border-b-[10px] border-yellow-650 active:translate-y-1.5 active:border-b-[2px] hover:scale-105 transition-all shadow-[0_15px_40px_rgba(251,191,36,0.65)] hover:bg-yellow-350 cursor-pointer uppercase tracking-tight"
                >
                  ¡ABRIR SORPRESA! 🎉
                </button>

                <div className="flex gap-4">
                  <div className="flex items-center bg-white/20 px-4 py-2 rounded-full border border-white/30 backdrop-blur-md">
                    <span className="mr-2">🎶</span>
                    <span className="text-xs font-black uppercase tracking-widest pb-0.5">Música: ON</span>
                  </div>
                  <div className="flex items-center bg-white/20 px-4 py-2 rounded-full border border-white/30 backdrop-blur-md">
                    <span className="mr-2">🔥</span>
                    <span className="text-xs font-black uppercase tracking-widest pb-0.5">Vibra: MAX</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 text-slate-100/70 text-xs font-mono">
                Recomendado: Activa el volumen para disfrutar de la música y sonidos festivos 🔊
              </div>
            </motion.div>

          ) : (
            
            /* ================= VIEW 2: OPENED SURPRISE (DANCING MONKEY & CONSOLE) ================= */
            <motion.div
              key="opened-surprise"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-12 pl-1 pr-1"
            >
              
              {/* Left Column: The Star of the Show (Estherlina's Dancing Monkey) */}
              <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
                <DancingMonkey onMonkeyClick={() => {
                  soundSystem.playSlideWhistle();
                  // Spawn visual fireworks on clicked points
                  if (fireworksRef.current) {
                    const width = window.innerWidth;
                    fireworksRef.current.spawnExplosion(width * 0.45 + (Math.random() * 80 - 40), window.innerHeight * 0.45, 25);
                  }
                }} />

                {/* Quick Hint */}
                <span className="text-[10px] text-yellow-250 font-mono mt-3 flex items-center gap-1 animate-pulse justify-center">
                  💡 Tip: ¡Haz clic directo en el simio para hacerlo girar y soltar bananas! 🍌
                </span>
              </div>

              {/* Right Column: Interaction Sandbox Console & Soundboard */}
              <div className="w-full lg:w-1/2 flex flex-col gap-5 self-stretch justify-center">
                
                {/* Title Badge / Nav Headers */}
                <div className="bg-white/10 backdrop-blur-md border-4 border-white rounded-[2rem] overflow-hidden shadow-2xl">
                  {/* Console Header Tabs */}
                  <div className="flex border-b-4 border-white bg-white/5 p-2 gap-2">
                    <button
                      id="sounds-tab-btn"
                      onClick={() => setActiveTab('sounds')}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs md:text-sm font-black flex items-center justify-center gap-2 transition duration-200 cursor-pointer ${
                        activeTab === 'sounds'
                          ? 'bg-yellow-400 text-indigo-950 shadow-md border-b-4 border-yellow-600'
                          : 'text-white hover:text-yellow-300 hover:bg-white/5 font-bold'
                      }`}
                    >
                      <Zap className="w-4 h-4 fill-current" /> CONSOLA FIESTERA
                    </button>
                    <button
                      id="card-tab-btn"
                      onClick={() => setActiveTab('card')}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs md:text-sm font-black flex items-center justify-center gap-2 transition duration-200 cursor-pointer ${
                        activeTab === 'card'
                          ? 'bg-yellow-400 text-indigo-950 shadow-md border-b-4 border-yellow-600'
                          : 'text-white hover:text-yellow-300 hover:bg-white/5 font-bold'
                      }`}
                    >
                      <Heart className="w-4 h-4 fill-current" /> CARTA VIP
                    </button>
                  </div>

                  {/* Tab Body Contents */}
                  <div className="p-4 md:p-6 min-h-[300px] flex flex-col justify-between gap-6">
                    <AnimatePresence mode="wait">
                      {activeTab === 'sounds' ? (
                        <motion.div
                          key="tab-sounds"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.2 }}
                          className="flex flex-col gap-4"
                        >
                          <div>
                            <h4 className="text-sm font-mono font-bold text-yellow-300 mb-1 flex items-center gap-1.5 uppercase">
                              🎼 SINTETIZADOR DE ESTHERLINA
                            </h4>
                            <p className="text-xs text-indigo-100">
                              Haz sonar el ritmo de la selva presionando los botones de ondas:
                            </p>
                          </div>

                          {/* Soundboard Buttons grid */}
                          <div className="grid grid-cols-2 gap-3 mt-1">
                            <button
                              id="btn-sfx-monkey"
                              onClick={() => playSfx('monkey')}
                              className="bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-yellow-300 p-3.5 rounded-2xl flex flex-col items-center gap-1 text-center transition group active:scale-95 cursor-pointer hover:shadow-lg"
                            >
                              <span className="text-3xl group-hover:scale-125 transition duration-200">🐒</span>
                              <span className="text-xs font-black text-white">Grito Uh Ah</span>
                              <span className="text-[9px] font-mono text-purple-200">Simio Fiestero</span>
                            </button>

                            <button
                              id="btn-sfx-trumpet"
                              onClick={() => playSfx('trumpet')}
                              className="bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-cyan-300 p-3.5 rounded-2xl flex flex-col items-center gap-1 text-center transition group active:scale-95 cursor-pointer hover:shadow-lg"
                            >
                              <span className="text-3xl group-hover:scale-125 transition duration-200">🎺</span>
                              <span className="text-xs font-black text-white">Trompetas</span>
                              <span className="text-[9px] font-mono text-cyan-200">Fanfarria Real</span>
                            </button>

                            <button
                              id="btn-sfx-laser"
                              onClick={() => playSfx('laser')}
                              className="bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-pink-300 p-3.5 rounded-2xl flex flex-col items-center gap-1 text-center transition group active:scale-95 cursor-pointer hover:shadow-lg"
                            >
                              <span className="text-3xl group-hover:scale-125 transition duration-200">⚡</span>
                              <span className="text-xs font-black text-white">Rayo Láser</span>
                              <span className="text-[9px] font-mono text-pink-200">Sintetizador Zap</span>
                            </button>

                            <button
                              id="btn-sfx-applause"
                              onClick={() => playSfx('applause')}
                              className="bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-purple-300 p-3.5 rounded-2xl flex flex-col items-center gap-1 text-center transition group active:scale-95 cursor-pointer hover:shadow-lg"
                            >
                              <span className="text-3xl group-hover:scale-125 transition duration-200">👏</span>
                              <span className="text-xs font-black text-white">Ovación Selva</span>
                              <span className="text-[9px] font-mono text-indigo-200">Aplausos VIP</span>
                            </button>

                            <button
                              id="btn-sfx-slide"
                              onClick={() => playSfx('slide')}
                              className="bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-green-300 p-3.5 rounded-2xl flex flex-col items-center gap-1 text-center transition group active:scale-95 cursor-pointer hover:shadow-lg"
                            >
                              <span className="text-3xl group-hover:scale-125 transition duration-200">🎈</span>
                              <span className="text-xs font-black text-white">Silbato Loco</span>
                              <span className="text-[9px] font-mono text-green-200">Efecto Slide</span>
                            </button>

                            <button
                              id="btn-music-toggle-body"
                              onClick={handleToggleMusic}
                              className={`border-2 p-3.5 rounded-2xl flex flex-col items-center gap-1 text-center transition group active:scale-95 cursor-pointer hover:shadow-lg ${
                                isMusicPlaying
                                  ? 'bg-yellow-400 text-indigo-950 border-yellow-450 font-black'
                                  : 'bg-white/10 hover:bg-white/20 border-white/30 text-white'
                              }`}
                            >
                              <span className="text-3xl group-hover:scale-125 transition duration-200">🎵</span>
                              <span className="text-xs font-black">{isMusicPlaying ? 'Música Activa' : 'Música Apagada'}</span>
                              <span className="text-[9px] font-mono opacity-80">Rhythm Beat</span>
                            </button>
                          </div>

                          {/* Explosión y fuegos directos */}
                          <div className="flex flex-col sm:flex-row gap-2 mt-2">
                            <button
                              id="btn-fireworks-ignite"
                              onClick={handleManualFirework}
                              className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-indigo-950 font-sans font-black text-sm py-4 px-6 rounded-2xl border-b-4 border-yellow-600 active:translate-y-1 active:border-b-[1px] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                            >
                              ✨ DISPARAR FUEGOS ARTIFICIALES 🎇
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="tab-card"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="flex flex-col gap-4 text-slate-100 text-sm leading-relaxed"
                        >
                          <div className="bg-white/15 p-5 rounded-2xl border-2 border-white/20 relative backdrop-blur-sm">
                            {/* Card Accent Cake Icon */}
                            <div className="absolute top-3 right-3 opacity-20">
                              <Cake className="w-16 h-16 text-yellow-300" />
                            </div>

                            <span className="font-mono text-yellow-300 text-xs font-black block mb-2">🎁 TARJETA DE FELICITACIÓN VIP</span>
                            <h3 className="text-lg text-white font-black mb-3 font-sans">
                              ¡FELIZ CUMPLEAÑOS ESTHERLINA! 🍌💎
                            </h3>
                            <p className="indent-4 text-[13px] text-zinc-100 mb-3 space-y-2 font-medium">
                              "En este día épico, toda la jungla suspende sus deberes de saltar lianas para entonar unánimemente el coro del cumpleaños feliz para ti, Estherlina. Que la vida te consienta con kilos de felicidad, salud brillante, risas imparables, éxitos gigantescos y tu swag de simia fiestera por siempre jamás."
                            </p>
                            <p className="text-[13px] text-yellow-250 italic text-right mt-4 font-black font-mono">
                              — Firmado: Tu fiel simio fiestero 🐵✍️
                            </p>
                          </div>

                          <div className="bg-white/10 rounded-2xl p-4 border border-white/20 text-xs text-yellow-100 font-semibold">
                            <strong>💡 NOTA:</strong> ¡Los chimpancés bailarines de Estherlina aumentan su nivel de alegría fiestera en un 500% cuando la música está activada! Sube el volumen y lánzale plátanos.
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Shared Footer Panel controls */}
                    <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between items-center text-xs text-indigo-100 font-mono gap-3 font-bold">
                      <span>CONSOLA FIESTERA v3.5</span>
                      <div className="flex gap-2">
                        <button
                          id="reset-surprise-btn"
                          onClick={() => {
                            soundSystem.stopBirthdaySong();
                            setHasOpenedSurprise(false);
                            setIsMusicPlaying(false);
                          }}
                          className="text-[11px] text-yellow-250 hover:text-white transition duration-200 cursor-pointer flex items-center gap-1 hover:underline bg-white/10 px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/20"
                        >
                          <RotateCw className="w-3.5 h-3.5 animate-spin" /> Reiniciar Regalo 🎁
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Funny BANANA LAUNCHER console element */}
                <div className="bg-white/15 backdrop-blur-md border-4 border-white rounded-[2rem] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl relative overflow-hidden">
                  <div className="absolute right-[-10px] bottom-[-10px] text-6xl opacity-15 pointer-events-none select-none">🍌</div>
                  <div className="flex items-center gap-4">
                    <div className="bg-yellow-400 text-indigo-950 p-3 rounded-full border-2 border-white shadow-md">
                      <span className="text-2xl block animate-bounce">🍌</span>
                    </div>
                    <div>
                      <h4 className="text-base font-black text-yellow-300 tracking-tight">LANZADOR DE BANANAS</h4>
                      <p className="text-xs text-indigo-100 font-medium">Lánzale bananas a Estherlina para encender su locura fiestera.</p>
                    </div>
                  </div>
                  <button
                    id="banana-thrower-trigger"
                    onClick={() => {
                      playSfx('slide');
                      // Trigger feeding click on monkey SVG
                      const svg = document.getElementById('monkey-interactive-svg');
                      if (svg) {
                        svg.click();
                      }
                    }}
                    className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-350 text-indigo-950 font-black text-sm uppercase px-6 py-4 rounded-2xl border-b-4 border-yellow-650 active:translate-y-1 active:border-b-0 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer animate-pulse"
                  >
                    🚀 ¡LANZAR PLÁTANO! 🍌
                  </button>
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* --- FOOTER --- */}
      <footer className="w-full py-4 text-center border-t border-white/5 bg-black/60 backdrop-blur-md text-[11px] font-mono text-slate-500 z-10 relative">
        <p className="flex justify-center items-center gap-1.5">
          Hecho con cariño para <strong className="text-slate-300">Estherlina</strong> en su Cumpleaños • 2026 UTC
        </p>
      </footer>

    </div>
  );
}
