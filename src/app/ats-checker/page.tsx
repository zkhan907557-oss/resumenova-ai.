'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Shield, CheckCircle2, AlertTriangle, XCircle,
  TrendingUp, FileText, Sparkles, ChevronDown, ChevronUp
} from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { analyzeResume, ATSResult } from '@/lib/ats';
import Navbar from '@/components/navbar';

const STATUS_CONFIG = {
  excellent: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: CheckCircle2 },
  good: { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: CheckCircle2 },
  warning: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: AlertTriangle },
  critical: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: XCircle },
};

export default function ATSCheckerPage() {
  const { resumeData } = useResumeStore();
  const [result, setResult] = useState<ATSResult | null>(null);
  const [jobDesc, setJobDesc] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (mounted) setResult(analyzeResume(resumeData, jobDesc || undefined));
  }, [resumeData, jobDesc, mounted]);

  if (!mounted) return <div className="min-h-screen" />;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="p-2 rounded-xl glass-light hover:bg-white/[0.08] transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Shield className="w-6 h-6 text-emerald-400" /> ATS Resume Checker
            </h1>
            <p className="text-sm text-slate-400 mt-1">Analyze your resume for ATS compatibility</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Score Ring */}
            {result && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-8 text-center">
                <div className="relative w-36 h-36 mx-auto mb-4">
                  <svg className="w-36 h-36 -rotate-90" viewBox="0 0 144 144">
                    <circle cx="72" cy="72" r="62" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="10" />
                    <motion.circle
                      cx="72" cy="72" r="62" fill="none"
                      stroke={result.score >= 80 ? '#10b981' : result.score >= 50 ? '#f59e0b' : '#ef4444'}
                      strokeWidth="10" strokeLinecap="round"
                      strokeDasharray={389.6}
                      initial={{ strokeDashoffset: 389.6 }}
                      animate={{ strokeDashoffset: 389.6 * (1 - result.score / 100) }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">{result.score}</span>
                    <span className="text-xs text-slate-400">/ 100</span>
                  </div>
                </div>
                <p className="text-sm text-slate-300 max-w-md mx-auto">{result.overallFeedback}</p>
                <Link href="/builder" className="inline-flex items-center gap-2 mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
                  <FileText className="w-4 h-4" /> Edit Resume to Improve Score
                </Link>
              </motion.div>
            )}

            {/* Section Breakdown */}
            {result && (
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-white">Section Analysis</h2>
                {result.sections.map((section) => {
                  const cfg = STATUS_CONFIG[section.status];
                  const Icon = cfg.icon;
                  const isOpen = expanded === section.name;
                  return (
                    <motion.div key={section.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`glass-card rounded-xl overflow-hidden border ${cfg.border}`}>
                      <button
                        onClick={() => setExpanded(isOpen ? null : section.name)}
                        className="w-full flex items-center justify-between p-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center`}>
                            <Icon className={`w-4 h-4 ${cfg.color}`} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{section.name}</p>
                            <p className="text-xs text-slate-500">{section.score}/{section.maxScore} points</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-2 bg-white/[0.06] rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${section.status === 'excellent' ? 'bg-emerald-400' : section.status === 'good' ? 'bg-blue-400' : section.status === 'warning' ? 'bg-amber-400' : 'bg-red-400'}`} style={{ width: `${(section.score / section.maxScore) * 100}%` }} />
                          </div>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                        </div>
                      </button>
                      {isOpen && (
                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="border-t border-white/[0.04] p-4">
                          <ul className="space-y-2">
                            {section.feedback.map((fb, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                                <span className="mt-1">•</span> {fb}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Job Description Input */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" /> Match to Job Posting
              </h3>
              <p className="text-xs text-slate-500 mb-3">Paste a job description to check keyword matching</p>
              <textarea
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                placeholder="Paste job description here..."
                rows={6}
                className="input-premium text-sm resize-none"
              />
            </div>

            {/* Keywords */}
            {result && result.keywords.length > 0 && (
              <div className="glass-card rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Keywords
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.keywords.map((kw) => (
                    <span key={kw.word} className={`px-2 py-1 rounded-lg text-[11px] font-medium ${kw.found ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                      {kw.found ? '✓' : '✗'} {kw.word}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <Link href="/builder" className="block w-full py-2.5 px-4 rounded-xl glass-light text-sm text-indigo-300 hover:bg-indigo-500/10 transition-colors text-center">
                  Edit Resume
                </Link>
                <Link href="/templates" className="block w-full py-2.5 px-4 rounded-xl glass-light text-sm text-purple-300 hover:bg-purple-500/10 transition-colors text-center">
                  Change Template
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
