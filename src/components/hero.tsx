'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Play, ArrowRight, CheckCircle2, TrendingUp, Shield, FileText } from 'lucide-react';

function FloatingCard({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function ParticleField() {
  const [particles, setParticles] = useState<Array<{
    width: string; height: string; left: string; top: string; background: string; animation: string;
  }>>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }).map(() => ({
        width: Math.random() * 4 + 1 + 'px',
        height: Math.random() * 4 + 1 + 'px',
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        background: `rgba(${99 + Math.random() * 50}, ${102 + Math.random() * 60}, 241, ${Math.random() * 0.5 + 0.1})`,
        animation: `float ${6 + Math.random() * 8}s ${Math.random() * 4}s ease-in-out infinite`,
      }))
    );
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((style, i) => (
        <div key={i} className="absolute rounded-full" style={style} />
      ))}
    </div>
  );
}

function MiniResumePreview() {
  return (
    <div className="w-full h-full bg-white rounded-lg shadow-2xl p-3 text-[6px] leading-relaxed text-slate-800 overflow-hidden">
      {/* Header */}
      <div className="border-b border-slate-200 pb-2 mb-2">
        <div className="text-[10px] font-bold text-slate-900">Alexander Mitchell</div>
        <div className="text-[7px] text-indigo-600 font-medium">Senior Software Engineer</div>
        <div className="text-[5px] text-slate-500 mt-0.5">San Francisco, CA • alex@email.com • (555) 123-4567</div>
      </div>
      {/* Summary */}
      <div className="mb-2">
        <div className="text-[7px] font-bold text-indigo-600 uppercase tracking-wider mb-0.5">Summary</div>
        <div className="text-slate-600">Innovative software engineer with 8+ years of experience building scalable applications and leading cross-functional teams.</div>
      </div>
      {/* Experience */}
      <div className="mb-2">
        <div className="text-[7px] font-bold text-indigo-600 uppercase tracking-wider mb-0.5">Experience</div>
        <div className="mb-1">
          <div className="font-semibold text-slate-900">Lead Engineer • TechCorp Inc.</div>
          <div className="text-slate-500 text-[5px]">Jan 2021 – Present</div>
          <div className="text-slate-600">• Led team of 12 engineers to deliver microservices platform</div>
          <div className="text-slate-600">• Reduced deployment time by 60% through CI/CD optimization</div>
        </div>
        <div>
          <div className="font-semibold text-slate-900">Full Stack Developer • StartupXYZ</div>
          <div className="text-slate-500 text-[5px]">Mar 2018 – Dec 2020</div>
          <div className="text-slate-600">• Built React-based dashboard serving 50K+ daily active users</div>
        </div>
      </div>
      {/* Skills */}
      <div>
        <div className="text-[7px] font-bold text-indigo-600 uppercase tracking-wider mb-0.5">Skills</div>
        <div className="flex flex-wrap gap-0.5">
          {['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'GraphQL', 'PostgreSQL'].map(s => (
            <span key={s} className="px-1 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[5px]">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 mesh-bg bg-grid" />
      
      {/* Gradient Orbs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
        style={{
          background: 'radial-gradient(circle, #6366f1, transparent 70%)',
          left: '10%',
          top: '20%',
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] opacity-15"
        style={{
          background: 'radial-gradient(circle, #8b5cf6, transparent 70%)',
          right: '10%',
          bottom: '20%',
          transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full blur-[80px] opacity-10"
        style={{
          background: 'radial-gradient(circle, #06b6d4, transparent 70%)',
          right: '30%',
          top: '10%',
          transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />

      <ParticleField />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
          {/* LEFT SIDE — Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300">AI-Powered Resume Builder</span>
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight font-display"
            >
              <span className="text-white">Create The Most</span>
              <br />
              <span className="gradient-text">Powerful AI Resume</span>
              <br />
              <span className="text-white">Of Your Career</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg sm:text-xl text-slate-400 max-w-xl leading-relaxed"
            >
              Build premium ATS-optimized resumes with real AI assistance, modern templates, and live editing.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/builder"
                className="btn-premium text-base px-8 py-4 flex items-center justify-center gap-2.5 group"
              >
                <Sparkles className="w-5 h-5" />
                Create Resume
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div
                role="button"
                tabIndex={0}
                className="btn-outline-premium text-base px-8 py-4 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </div>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              {[
                { icon: CheckCircle2, text: 'ATS-Optimized' },
                { icon: Shield, text: '100% Private' },
                { icon: TrendingUp, text: '3x More Interviews' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-slate-500">
                  <Icon className="w-4 h-4 text-emerald-400" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT SIDE — Visual */}
          <div className="relative lg:pl-8">
            {/* Main Resume Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
              style={{
                perspective: '1000px',
                transform: `rotateY(${mousePos.x * 0.1}deg) rotateX(${mousePos.y * -0.1}deg)`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              {/* Glow behind resume */}
              <div className="absolute -inset-4 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-cyan-500/20 rounded-2xl blur-2xl" />
              
              {/* Resume Card */}
              <div className="relative w-full max-w-sm mx-auto aspect-[210/280] rounded-xl overflow-hidden shadow-2xl shadow-indigo-500/10 border border-white/10">
                <MiniResumePreview />
              </div>
            </motion.div>

            {/* Floating ATS Score Widget */}
            <FloatingCard
              className="absolute -left-4 top-8 z-20"
              delay={0.8}
            >
              <div className="glass-strong rounded-xl p-3 shadow-xl shadow-black/20 w-44">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">ATS Score</div>
                    <div className="text-lg font-bold text-emerald-400">94%</div>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '94%' }}
                    transition={{ delay: 1.5, duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"
                  />
                </div>
              </div>
            </FloatingCard>

            {/* AI Suggestion Card */}
            <FloatingCard
              className="absolute -right-2 top-1/3 z-20"
              delay={1.2}
            >
              <div className="glass-strong rounded-xl p-3 shadow-xl shadow-black/20 w-48">
                <div className="flex items-center gap-2 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-[10px] font-semibold text-indigo-300 uppercase tracking-wider">AI Suggestion</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  &ldquo;Add quantifiable metrics to boost your experience section impact by 40%&rdquo;
                </p>
              </div>
            </FloatingCard>

            {/* Resume Completion Ring */}
            <FloatingCard
              className="absolute -left-2 bottom-12 z-20"
              delay={1.0}
            >
              <div className="glass-strong rounded-xl p-3 shadow-xl shadow-black/20">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                      <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(99,102,241,0.15)" strokeWidth="3" />
                      <motion.circle
                        cx="24" cy="24" r="20" fill="none" stroke="url(#gradient)" strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={125.6}
                        initial={{ strokeDashoffset: 125.6 }}
                        animate={{ strokeDashoffset: 125.6 * 0.15 }}
                        transition={{ delay: 1.8, duration: 1.5, ease: 'easeOut' }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#818cf8" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">85%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">Complete</div>
                    <div className="text-sm font-semibold text-white">Resume Ready</div>
                  </div>
                </div>
              </div>
            </FloatingCard>

            {/* Analytics Mini */}
            <FloatingCard
              className="absolute right-0 bottom-4 z-20"
              delay={1.4}
            >
              <div className="glass-strong rounded-xl p-3 shadow-xl shadow-black/20 w-36">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Views Today</div>
                <div className="flex items-end gap-1 h-8">
                  {[40, 65, 45, 80, 60, 90, 75].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 2 + i * 0.1, duration: 0.5, ease: 'easeOut' }}
                      className="flex-1 rounded-sm bg-gradient-to-t from-indigo-500 to-purple-400"
                    />
                  ))}
                </div>
              </div>
            </FloatingCard>
          </div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020617] to-transparent" />
    </section>
  );
}
