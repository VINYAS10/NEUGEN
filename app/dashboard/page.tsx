"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [score, setScore] = useState(78);

  useEffect(() => {
    const interval = setInterval(() => {
      setScore((prev) => {
        const change = Math.floor(Math.random() * 8) - 4;
        let newScore = prev + change;
        if (newScore > 100) newScore = 100;
        if (newScore < 0) newScore = 0;
        return newScore;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#0B1120] text-white p-8">

      <h1 className="text-3xl font-bold mb-10 bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
        Mental Momentum Dashboard
      </h1>

      <motion.div
        key={score}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
      >
        <h2 className="text-xl text-white/70 mb-6">Live Momentum Score</h2>

        <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
          {score}
        </div>

        <div className="mt-6 w-full bg-white/10 h-3 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500"
            style={{ width: `${score}%` }}
          />
        </div>

        <p className="mt-6 text-white/50">
          Real-time simulated cognitive performance metric.
        </p>
      </motion.div>

    </main>
  );
}