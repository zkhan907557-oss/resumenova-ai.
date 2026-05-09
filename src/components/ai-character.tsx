'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, X } from 'lucide-react';

const AI_TIPS = [
  "💡 Tip: Use action verbs to start your bullet points for stronger impact.",
  "🎯 Tip: Quantify your achievements — numbers stand out to recruiters.",
  "⚡ Tip: Keep your resume to 1-2 pages for best ATS compatibility.",
  "🌟 Tip: Tailor your resume keywords to match each job description.",
  "🔑 Tip: Place your most relevant experience at the top of each section.",
  "📊 Tip: Include metrics like revenue growth, team size, or efficiency gains.",
  "🎨 Tip: Consistent formatting shows attention to detail.",
  "🚀 Tip: A strong summary section can increase callbacks by 36%.",
];

export default function AICharacter() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTip, setCurrentTip] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % AI_TIPS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-20 right-0 w-80 glass-strong rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/10 mb-2"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">ResumeNova AI</div>
                  <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 rounded-lg hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTip}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-light rounded-xl p-3"
                >
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {AI_TIPS[currentTip]}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-2">
                <button className="px-3 py-2 rounded-lg glass-light text-xs font-medium text-indigo-300 hover:bg-indigo-500/10 transition-colors">
                  Write Summary
                </button>
                <button className="px-3 py-2 rounded-lg glass-light text-xs font-medium text-purple-300 hover:bg-purple-500/10 transition-colors">
                  Check ATS
                </button>
                <button className="px-3 py-2 rounded-lg glass-light text-xs font-medium text-cyan-300 hover:bg-cyan-500/10 transition-colors">
                  Suggest Skills
                </button>
                <button className="px-3 py-2 rounded-lg glass-light text-xs font-medium text-emerald-300 hover:bg-emerald-500/10 transition-colors">
                  Cover Letter
                </button>
              </div>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-1.5 pb-3">
              {AI_TIPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTip(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    i === currentTip ? 'bg-indigo-400 w-4' : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating AI Button */}
      <motion.button
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setIsExpanded(!isExpanded)}
        className="relative group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Glow ring */}
        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-500 animate-spin-slow" />
        
        {/* Button */}
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300">
          <motion.div
            animate={isExpanded ? { rotate: 180 } : { rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            {isExpanded ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <MessageCircle className="w-6 h-6 text-white" />
            )}
          </motion.div>

          {/* Pulse indicator */}
          {!isExpanded && (
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-surface-950 animate-pulse" />
          )}
        </div>
      </motion.button>
    </div>
  );
}
