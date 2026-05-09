'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Sparkles, FileText, Shield, Palette, Download, Zap,
  BarChart3, Brain, Layout, Globe, Lock, Rocket
} from 'lucide-react';

const FEATURES = [
  {
    icon: Brain,
    title: 'AI Resume Writer',
    description: 'Generate professional content with GPT-4 and Gemini AI. Get tailored suggestions for every section.',
    color: 'from-indigo-500 to-purple-500',
    glow: 'shadow-indigo-500/20',
  },
  {
    icon: Shield,
    title: 'ATS Optimization',
    description: 'Real-time ATS scoring with keyword analysis. Ensure your resume passes every screening system.',
    color: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: Palette,
    title: '30+ Premium Templates',
    description: 'World-class designs from minimal to executive. Each template is crafted for maximum impact.',
    color: 'from-pink-500 to-rose-500',
    glow: 'shadow-pink-500/20',
  },
  {
    icon: Zap,
    title: 'Live Preview',
    description: 'See changes instantly as you type. Real-time rendering with zoom controls and multi-page support.',
    color: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/20',
  },
  {
    icon: Download,
    title: 'Multi-Format Export',
    description: 'Export to PDF, DOCX, and PNG with perfect formatting. ATS-friendly output guaranteed.',
    color: 'from-cyan-500 to-blue-500',
    glow: 'shadow-cyan-500/20',
  },
  {
    icon: Layout,
    title: 'Drag & Drop Builder',
    description: 'Intuitive multi-step builder with drag-and-drop sections. Customize every detail effortlessly.',
    color: 'from-violet-500 to-purple-500',
    glow: 'shadow-violet-500/20',
  },
  {
    icon: BarChart3,
    title: 'Resume Analytics',
    description: 'Track views, downloads, and ATS performance. Data-driven insights to improve your resume.',
    color: 'from-blue-500 to-indigo-500',
    glow: 'shadow-blue-500/20',
  },
  {
    icon: Globe,
    title: 'AI Cover Letters',
    description: 'Generate matching cover letters tailored to each job posting with a single click.',
    color: 'from-teal-500 to-emerald-500',
    glow: 'shadow-teal-500/20',
  },
  {
    icon: Lock,
    title: '100% Privacy',
    description: 'Your data stays private. Local-first storage with optional cloud sync. No data sharing.',
    color: 'from-slate-500 to-zinc-500',
    glow: 'shadow-slate-500/20',
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: typeof FEATURES[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-20 blur transition-opacity duration-500`} />
      <div className="relative glass-card rounded-2xl p-6 h-full hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-1">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg ${feature.glow} group-hover:scale-110 transition-transform duration-300`}>
          <feature.icon className="w-6 h-6 text-white" />
        </div>

        {/* Content */}
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-white/95">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          {feature.description}
        </p>

        {/* Hover arrow */}
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-indigo-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
          Learn more →
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(titleRef, { once: true, margin: '-100px' });

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[150px] opacity-10 bg-indigo-600 left-1/4 top-1/4" />
        <div className="absolute w-[400px] h-[400px] rounded-full blur-[120px] opacity-10 bg-purple-600 right-1/4 bottom-1/4" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-slate-300">Powerful Features</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display mb-6"
          >
            <span className="text-white">Everything You Need To</span>{' '}
            <span className="gradient-text">Land Your Dream Job</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-slate-400 leading-relaxed"
          >
            Professional resume building powered by cutting-edge AI. Create, optimize, and export resumes that get you hired.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
