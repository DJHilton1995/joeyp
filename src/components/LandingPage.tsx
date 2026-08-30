import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Shield, Zap } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  const [typedText, setTypedText] = useState('');
  const [showButton, setShowButton] = useState(false);
  
  const text = "INITIALIZING JOEY_OS CORE // QUANTUM ENCLAVE READY...";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setTypedText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => setShowButton(true), 500);
      }
    }, 50);
    
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050014] overflow-hidden font-mono selection:bg-pink-500/30">
      {/* 80s Grid Floor */}
      <div className="absolute inset-0 perspective-[1000px]">
        <div className="absolute bottom-[-50%] left-[-50%] right-[-50%] top-[40%] bg-[linear-gradient(rgba(255,0,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.2)_1px,transparent_1px)] bg-[length:50px_50px] [transform:rotateX(75deg)] origin-top animate-grid-flow" style={{
          boxShadow: 'inset 0 100px 100px #050014'
        }} />
      </div>

      {/* 3D Laser Animations */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`laser-${i}`}
            className="absolute top-1/2 left-1/2 w-[200vw] h-[2px] bg-cyan-400 shadow-[0_0_15px_#00ffff,0_0_30px_#00ffff]"
            initial={{ 
              opacity: 0,
              rotate: (i * 45),
              x: '-50%',
              y: '-50%',
              scaleX: 0
            }}
            animate={{
              opacity: [0, 0.8, 0],
              rotate: [(i * 45), (i * 45) + 20],
              scaleX: [0, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear"
            }}
          />
        ))}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`laser-pink-${i}`}
            className="absolute top-1/2 left-1/2 w-[150vw] h-[3px] bg-pink-500 shadow-[0_0_20px_#ff007f,0_0_40px_#ff007f]"
            initial={{ 
              opacity: 0,
              rotate: (i * 60) + 30,
              x: '-50%',
              y: '-50%',
              scaleX: 0
            }}
            animate={{
              opacity: [0, 0.6, 0],
              rotate: [(i * 60) + 30, (i * 60) + 0],
              scaleX: [0, 1, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Trippy Geometric Shapes */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none perspective-[800px]">
         <motion.div 
           className="w-96 h-96 border-4 border-purple-500/30 rounded-full absolute"
           animate={{ rotateX: 360, rotateY: 180 }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
         />
         <motion.div 
           className="w-80 h-80 border-2 border-cyan-500/40 rounded-full absolute"
           animate={{ rotateX: -180, rotateY: 360 }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         />
         <motion.div 
           className="w-64 h-64 border border-pink-500/50 absolute"
           animate={{ rotateZ: 360, scale: [1, 1.2, 1] }}
           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
         />
      </div>

      {/* Center Console */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Presentation */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 relative group"
        >
          <div className="absolute inset-0 bg-cyan-500/20 blur-[50px] rounded-full group-hover:bg-pink-500/30 transition-colors duration-1000"></div>
          <img 
            src="/src/assets/images/joey_palma_ai_logo_zoomed_out_1782931985729.jpg" 
            alt="JoeyPalmaAI Core Logo" 
            className="w-40 h-40 rounded-2xl border-2 border-cyan-400 shadow-[0_0_30px_rgba(0,255,255,0.6)] relative z-10 object-cover"
          />
          
          {/* Cyber accents around logo */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-pink-500 rounded-tl-lg"></div>
          <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-400 rounded-tr-lg"></div>
          <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400 rounded-bl-lg"></div>
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-pink-500 rounded-br-lg"></div>
        </motion.div>

        {/* Title */}
        <motion.h1 
          className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 uppercase tracking-tighter mb-4 text-center filter drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          JoeyPalmaAI
        </motion.h1>

        {/* Status Text Terminal */}
        <div className="bg-black/60 border border-cyan-900/50 p-4 rounded-lg backdrop-blur-md mb-8 w-full max-w-lg min-h-[80px] flex items-center shadow-[0_0_20px_rgba(0,0,0,0.8)]">
          <Terminal className="w-5 h-5 text-cyan-400 mr-3 animate-pulse shrink-0" />
          <p className="text-cyan-400 text-sm md:text-base font-bold tracking-wider leading-relaxed">
            {typedText}
            <span className="animate-pulse inline-block w-2 h-4 bg-pink-500 ml-1 translate-y-0.5"></span>
          </p>
        </div>

        {/* Enter Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showButton ? 1 : 0, y: showButton ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className={`group relative overflow-hidden px-12 py-4 rounded-lg bg-transparent border-2 border-pink-500 text-pink-500 font-black text-xl uppercase tracking-widest transition-all hover:scale-105 hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] ${showButton ? 'pointer-events-auto' : 'pointer-events-none'}`}
          onClick={onEnter}
        >
          <div className="absolute inset-0 bg-pink-500/10 group-hover:bg-cyan-400/10 transition-colors"></div>
          <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-45deg] group-hover:animate-shine"></div>
          <span className="relative flex items-center gap-3">
            <Zap className="w-6 h-6" />
            Establish Connection
            <Shield className="w-6 h-6" />
          </span>
        </motion.button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes grid-flow {
          0% { transform: rotateX(75deg) translateY(0); }
          100% { transform: rotateX(75deg) translateY(50px); }
        }
        .animate-grid-flow {
          animation: grid-flow 2s linear infinite;
        }
        @keyframes shine {
          0% { left: -100%; }
          100% { left: 200%; }
        }
        .animate-shine {
          animation: shine 1.5s ease-out;
        }
      `}} />
    </div>
  );
}
