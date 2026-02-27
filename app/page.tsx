"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const [score, setScore] = useState(72);

  useEffect(() => {
    const interval = setInterval(() => {
      setScore((prev) => {
        const change = Math.floor(Math.random() * 6) - 3;
        let newScore = prev + change;
        if (newScore > 100) newScore = 100;
        if (newScore < 0) newScore = 0;
        return newScore;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-[#0B1120] text-white min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/5 border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-xl bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
            NEUGEN
          </h1>
          <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 hover:opacity-90 transition">
            Login
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6">
        <div className="absolute w-[700px] h-[700px] bg-violet-600/20 blur-[160px] rounded-full -top-32 left-1/2 -translate-x-1/2" />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl"
        >
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
            Measure Your Mental Momentum.
          </h1>

          <p className="mt-6 text-lg text-white/60">
            Real-time cognitive analytics powered by behavioral scoring,
            predictive insights, and dynamic performance tracking.
          </p>

          <button className="mt-10 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 shadow-[0_0_40px_rgba(139,92,246,0.4)] hover:scale-105 transition-all duration-300">
            Get Started
          </button>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid md:grid-cols-3 gap-10"
        >
          {[
            {
              title: "Real-Time Scoring",
              desc: "Track cognitive performance dynamically with live behavioral metrics."
            },
            {
              title: "Predictive Insights",
              desc: "AI-powered models forecast mental fatigue and productivity dips."
            },
            {
              title: "Performance Dashboard",
              desc: "Interactive visualizations to measure and improve mental momentum."
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                {feature.title}
              </h3>
              <p className="text-white/60">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* LIVE SCORE */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <motion.div
          key={score}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <h2 className="text-2xl text-white/70 mb-6">
            Live Mental Momentum Score
          </h2>

          <div className="text-7xl font-bold bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
            {score}
          </div>

          <p className="mt-6 text-white/50">
            Dynamically updating behavioral score based on simulated cognitive inputs.
          </p>
        </motion.div>
      </section>

    </main>
  );
}