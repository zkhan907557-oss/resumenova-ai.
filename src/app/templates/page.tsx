'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Crown, Star, Check, ArrowRight, Palette } from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { TEMPLATES } from '@/components/resume-templates';
import ResumeTemplate from '@/components/resume-templates';
import { DEFAULT_RESUME_DATA } from '@/types/resume';
import Navbar from '@/components/navbar';

const SAMPLE_DATA = {
  ...DEFAULT_RESUME_DATA,
  personalInfo: { fullName: 'Alexander Mitchell', jobTitle: 'Senior Software Engineer', email: 'alex@email.com', phone: '(555) 123-4567', location: 'San Francisco, CA', linkedin: 'linkedin.com/in/alex', website: 'alexm.dev', github: 'github.com/alexm', photo: '' },
  summary: 'Innovative software engineer with 8+ years of experience building scalable applications. Led cross-functional teams to deliver high-impact products.',
  experience: [{ id: '1', company: 'TechCorp Inc.', position: 'Lead Engineer', location: 'SF', startDate: '2021-01', endDate: '', current: true, description: 'Leading team of 12 engineers on microservices platform.', highlights: ['Reduced deployment time by 60%', 'Increased revenue by $2M'] }],
  education: [{ id: '1', institution: 'MIT', degree: 'B.S.', field: 'Computer Science', location: 'Cambridge, MA', startDate: '2012-09', endDate: '2016-05', gpa: '3.9', highlights: [] }],
  skills: [{ id: '1', name: 'React', level: 5, category: 'Technical' }, { id: '2', name: 'TypeScript', level: 5, category: 'Technical' }, { id: '3', name: 'Node.js', level: 4, category: 'Technical' }, { id: '4', name: 'Python', level: 4, category: 'Technical' }, { id: '5', name: 'AWS', level: 4, category: 'Technical' }],
  projects: [],
  certifications: [],
};

const CATEGORIES = ['All', ...new Set(TEMPLATES.map(t => t.category))];

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { setTemplate } = useResumeStore();
  const router = useRouter();

  const filtered = activeCategory === 'All' ? TEMPLATES : TEMPLATES.filter(t => t.category === activeCategory);

  const handleSelect = (templateId: string) => {
    setTemplate(templateId);
    router.push('/builder');
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm mb-6">
            <Palette className="w-4 h-4 text-indigo-400" />
            <span className="text-slate-300">Premium Templates</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Choose Your <span className="gradient-text">Perfect Template</span>
          </h1>
          <p className="text-slate-400">Professionally designed, ATS-optimized resume templates that make a lasting impression</p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'glass-light text-slate-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredId(template.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative"
            >
              {/* Preview */}
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] hover:border-indigo-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10">
                {/* Badges */}
                <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                  {template.premium && (
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[10px] font-bold text-white flex items-center gap-1">
                      <Crown className="w-3 h-3" /> PRO
                    </span>
                  )}
                  {template.new && (
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-[10px] font-bold text-white">NEW</span>
                  )}
                  {template.popular && (
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-[10px] font-bold text-white flex items-center gap-1">
                      <Star className="w-3 h-3" /> POPULAR
                    </span>
                  )}
                </div>

                {/* Template Preview */}
                <div className="aspect-[210/297] overflow-hidden bg-white">
                  <div className="transform scale-[0.35] origin-top-left w-[286%] h-[286%]">
                    <ResumeTemplate data={{ ...SAMPLE_DATA, templateId: template.id, themeColor: template.colors[0] }} />
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center p-4 transition-opacity duration-300 ${hoveredId === template.id ? 'opacity-100' : 'opacity-0'}`}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelect(template.id)}
                    className="btn-premium text-sm px-6 py-2.5 flex items-center gap-2 w-full justify-center cursor-pointer"
                  >
                    <Check className="w-4 h-4" /> <span>Use Template</span> <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="mt-3 px-1">
                <h3 className="font-semibold text-white text-sm">{template.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{template.description}</p>
                {/* Color options */}
                <div className="flex gap-1.5 mt-2">
                  {template.colors.map((color) => (
                    <div key={color} className="w-4 h-4 rounded-full border-2 border-white/10 hover:scale-125 transition-transform cursor-pointer" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
