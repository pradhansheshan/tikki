"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function ValentinePage() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const router = useRouter();

  const phrases = [
    "No", 
    "Are you sure?", 
    "Really sure?", 
    "Pakka No..", 
    "Think again!", 
    "Last chance!", 
    "Surely not?", 
    "Ab mera kya hoga..",
    "You might regret this!", 
    "Give it another thought!", 
    "Are you absolutely sure?", 
    "Ab tak to Hnn bol dena tha", 
    "This could be a mistake!", 
    "Have a heart!", 
    "Aapse ye ummid nahi thi", 
    "Don't be so rude!", 
    "Change of mind?", 
    "Kuch to khayal karo mera", 
    "Is that your final answer?", 
    "You're breaking my heart ;("
  ];

  const moveButton = () => {
    // 1. Calculate random positions across the whole screen
    // Subtracting ~100px to keep the button fully visible near edges
    const maxWidth = typeof window !== 'undefined' ? window.innerWidth - 120 : 0;
    const maxHeight = typeof window !== 'undefined' ? window.innerHeight - 60 : 0;

    const randomX = Math.floor(Math.random() * maxWidth);
    const randomY = Math.floor(Math.random() * maxHeight);

    setNoButtonPos({ x: randomX, y: randomY });
    setNoCount(noCount + 1);
    setHasMoved(true);
  };

  // Subtle growth: starts at 16px, adds 2px each time she misses
  const yesButtonFontSize = 16 + (noCount * 2); 
  // Subtle padding increase
  const verticalPadding = 12 + (noCount * 1);
  const horizontalPadding = 24 + (noCount * 2);

  return (
    <div className="fixed inset-0 bg-[#fff0f3] overflow-hidden flex flex-col items-center justify-center px-4">
      {/* Visual background flair */}
      <div className="absolute top-10 left-10 text-2xl opacity-40">💖</div>
      <div className="absolute top-40 left-40 text-2xl opacity-40">✨</div>
      <div className="absolute top-60 left-90 text-2xl opacity-40">💖</div>
      <div className="absolute bottom-10 right-10 text-2xl opacity-40">✨</div>
      <div className="absolute bottom-30 right-80 text-2xl opacity-40">💖</div>
      <div className="absolute bottom-10 right-10 text-2xl opacity-40">✨</div>

      <motion.img 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        src="https://media.tenor.com/t76YpXp3z8AAAAAi/tkthao219-bubududu.gif" 
        alt="Cute bear" 
        className="w-40 h-40 mb-8 z-10"
      />

      <p className="text-2xl md:text-2xl font-bold text-[#ff4d6d] text-center
       mb-10 drop-shadow-sm leading-tight">Hi Tikki</p>
      
      <h1 className="text-3xl md:text-4xl font-black text-[#ff4d6d] text-center mb-10 drop-shadow-sm leading-tight">
        Will you be my <br/> Valentine? ❤️
      </h1>

      <div className="flex flex-row items-center justify-center gap-4 w-full">
        {/* SUBTLE GROWING YES BUTTON */}
        <motion.button
          layout
          onClick={() => router.push('/success')}
          style={{ 
            fontSize: `${yesButtonFontSize}px`,
            padding: `${verticalPadding}px ${horizontalPadding}px`
          }}
          className="bg-green-500 text-white font-bold rounded-full shadow-lg z-40 transition-all active:scale-95 whitespace-nowrap"
        >
          Yes
        </motion.button>

        {/* RUNAWAY NO BUTTON */}
        <motion.button
          layout
          style={hasMoved ? { 
            position: 'absolute', 
            left: noButtonPos.x, 
            top: noButtonPos.y,
            zIndex: 50 
          } : { 
            position: 'relative',
            zIndex: 50 
          }}
          // Transition settings for "buttery smooth" motion
          transition={{ type: "spring", stiffness: 250, damping: 25 }}
          onMouseEnter={moveButton}
          onTouchStart={(e) => {
            e.preventDefault(); // Prevents accidental click on mobile
            moveButton();
          }}
          className="bg-white border-2 border-[#ff4d6d] text-[#ff4d6d] font-bold py-3 px-8 rounded-full shadow-md whitespace-nowrap transition-colors hover:bg-rose-50"
        >
          {phrases[Math.min(noCount, phrases.length - 1)]}
        </motion.button>
      </div>
    </div>
  );
}