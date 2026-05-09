'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Plus, FileText, Trash2, Edit3, Download, BarChart3, Clock,
  TrendingUp, Eye, Sparkles, Search, LayoutGrid, List, Star
} from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { analyzeResume } from '@/lib/ats';
import Navbar from '@/components/navbar';

export default function DashboardPage() {
  const router = useRouter();
  const { savedResumes, deleteResume, loadResume, newResume, isAuthenticated, user } = useResumeStore();
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return <div className="min-h-screen" />;

  const filtered = savedResumes.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: savedResumes.length,
    avgScore: savedResumes.length > 0
      ? Math.round(savedResumes.reduce((sum, r) => sum + analyzeResume(r.data).score, 0) / savedResumes.length)
      : 0,
  };

  const handleNewResume = () => {
    newResume();
    router.push('/builder');
  };

  const handleEdit = (id: string) => {
    loadResume(id);
    router.push('/builder');
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">
              {isAuthenticated ? `Welcome back, ${user?.name?.split(' ')[0] || 'User'}` : 'Dashboard'}
            </h1>
            <p className="text-sm text-slate-400 mt-1">Manage and track your resumes</p>
          </div>
          <button onClick={handleNewResume} className="btn-premium text-sm flex items-center gap-2 self-start">
            <Plus className="w-4 h-4" /> New Resume
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Resumes', value: stats.total, icon: FileText, color: 'from-indigo-500 to-purple-500' },
            { label: 'Avg ATS Score', value: `${stats.avgScore}%`, icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
            { label: 'Templates Used', value: new Set(savedResumes.map(r => r.data.templateId)).size, icon: LayoutGrid, color: 'from-amber-500 to-orange-500' },
            { label: 'Last Updated', value: savedResumes.length > 0 ? new Date(savedResumes[savedResumes.length - 1].updatedAt).toLocaleDateString() : '—', icon: Clock, color: 'from-pink-500 to-rose-500' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-5 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search resumes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-10 py-2.5 text-sm"
            />
          </div>
          <div className="flex rounded-lg glass-light p-0.5">
            <button onClick={() => setView('grid')} className={`p-2 rounded-md transition-colors ${view === 'grid' ? 'bg-white/[0.1] text-white' : 'text-slate-500'}`}>
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button onClick={() => setView('list')} className={`p-2 rounded-md transition-colors ${view === 'list' ? 'bg-white/[0.1] text-white' : 'text-slate-500'}`}>
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Cards */}
        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No resumes yet</h3>
            <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">Create your first AI-powered resume and start landing more interviews</p>
            <button onClick={handleNewResume} className="btn-premium text-sm px-6 py-3 inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Create Your First Resume
            </button>
          </motion.div>
        ) : (
          <div className={view === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-5' : 'space-y-3'}>
            {filtered.map((resume, i) => {
              const atsScore = analyzeResume(resume.data).score;
              return (
                <motion.div
                  key={resume.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`group glass-card rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 ${view === 'list' ? 'flex items-center gap-4 p-4' : ''}`}
                >
                  {view === 'grid' && (
                    <div className="h-40 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 flex items-center justify-center relative overflow-hidden">
                      <div className="w-24 h-32 bg-white rounded shadow-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-indigo-300" />
                      </div>
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-full glass-strong text-[10px] font-semibold" style={{ color: atsScore >= 70 ? '#10b981' : atsScore >= 40 ? '#f59e0b' : '#ef4444' }}>
                        ATS: {atsScore}%
                      </div>
                    </div>
                  )}
                  <div className={view === 'grid' ? 'p-5' : 'flex-1'}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors truncate">{resume.name}</h3>
                        <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {new Date(resume.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                      {view === 'list' && (
                        <span className="text-xs font-semibold px-2 py-1 rounded-full glass-light" style={{ color: atsScore >= 70 ? '#10b981' : atsScore >= 40 ? '#f59e0b' : '#ef4444' }}>
                          ATS: {atsScore}%
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <div role="button" tabIndex={0} onClick={() => handleEdit(resume.id)} className="flex-1 py-2 rounded-lg glass-light text-xs font-medium text-indigo-300 hover:bg-indigo-500/10 transition-colors flex items-center justify-center gap-1 cursor-pointer">
                        <Edit3 className="w-3 h-3" /> <span>Edit</span>
                      </div>
                      <div role="button" tabIndex={0} onClick={() => { loadResume(resume.id); router.push('/ats-checker'); }} className="flex-1 py-2 rounded-lg glass-light text-xs font-medium text-emerald-300 hover:bg-emerald-500/10 transition-colors flex items-center justify-center gap-1 cursor-pointer">
                        <Eye className="w-3 h-3" /> <span>ATS</span>
                      </div>
                      <div role="button" tabIndex={0} onClick={() => { if(confirm('Delete this resume?')) deleteResume(resume.id); }} className="py-2 px-3 rounded-lg glass-light text-xs text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer">
                        <Trash2 className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
