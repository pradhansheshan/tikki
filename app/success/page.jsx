"use client";
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function SuccessPage() {
  useEffect(() => {
    // Blast confetti on load
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4d6d', '#ff758f', '#ffb3c1']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4d6d', '#ff758f', '#ffb3c1']
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-rose-50 text-center px-4">
      <img 
        src="https://i.ibb.co/LX7jD9zx/b9c03e4c-98b8-4f52-9540-d748b36c4947.png" 
        alt="Success" className="h-64 mb-8 rounded-lg shadow-lg"
      />
      <h1 className="text-5xl md:text-7xl font-black text-[#ff4d6d] mb-4">
        YAYYYYY! 🥰
      </h1>
      <p className="text-xl md:text-2xl text-rose-400 font-medium">
        I knew you’d say yes! You're stuck with me now! ❤️
      </p>
      <p className="mt-8 text-rose-300 italic">Can't wait for our date!</p>
    </div>
  );
}