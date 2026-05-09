'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  User, FileText, Briefcase, GraduationCap, Zap, FolderOpen, Award, Layout,
  Save, Download, Eye, EyeOff, ChevronLeft, ChevronRight, ZoomIn, ZoomOut,
  CheckCircle2, Loader2, Sparkles
} from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { BUILDER_STEPS, BuilderStep } from '@/types/resume';
import { TEMPLATES } from '@/components/resume-templates';
import ResumeTemplate from '@/components/resume-templates';
import { exportToPDF, exportToDOCX } from '@/lib/export';
import {
  PersonalInfoForm, SummaryForm, ExperienceForm,
  EducationForm, SkillsForm, ProjectsForm, CertificationsForm,
} from '@/components/builder-forms';
import Navbar from '@/components/navbar';

const STEP_ICONS: Record<string, React.ElementType> = {
  User, FileText, Briefcase, GraduationCap, Zap, FolderOpen, Award, Layout,
};

function TemplateSelector() {
  const { resumeData, setTemplate, setThemeColor } = useResumeStore();
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white">Choose Template</h2>
      <div className="grid grid-cols-2 gap-3">
        {TEMPLATES.map(t => (
          <div key={t.id} onClick={() => setTemplate(t.id)}
            role="button" tabIndex={0}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTemplate(t.id); } }}
            className={`rounded-xl p-3 text-left transition-all duration-300 cursor-pointer ${resumeData.templateId === t.id ? 'glass-card border-indigo-500/40 ring-1 ring-indigo-500/30' : 'glass-light hover:bg-white/[0.06]'}`}>
            <p className="text-sm font-medium text-white">{t.name}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{t.category}</p>
            <div className="flex gap-1 mt-2">
              {t.colors.map(c => (
                <span key={c} onClick={e => { e.stopPropagation(); setTemplate(t.id); setThemeColor(c); }}
                  role="button" tabIndex={0}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setTemplate(t.id); setThemeColor(c); } }}
                  className={`inline-block w-4 h-4 rounded-full border-2 transition-transform hover:scale-125 cursor-pointer ${resumeData.themeColor === c && resumeData.templateId === t.id ? 'border-white scale-125' : 'border-transparent'}`}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">Custom Color</label>
        <input type="color" value={resumeData.themeColor} onChange={e => setThemeColor(e.target.value)} className="w-full h-10 rounded-lg cursor-pointer bg-transparent" />
      </div>
    </div>
  );
}

export default function BuilderPage() {
  const { resumeData, currentStep, setCurrentStep, saveResume } = useResumeStore();
  const [showPreview, setShowPreview] = useState(true);
  const [zoom, setZoom] = useState(0.6);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    saveResume();
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExportPDF = async () => {
    setExporting(true);
    await exportToPDF('resume-preview-content', `${resumeData.personalInfo.fullName || 'resume'}.pdf`);
    setExporting(false);
  };

  const handleExportDOCX = () => {
    const el = document.getElementById('resume-preview-content');
    if (el) exportToDOCX(el.innerHTML, `${resumeData.personalInfo.fullName || 'resume'}.docx`);
  };

  const stepIdx = BUILDER_STEPS.findIndex(s => s.key === currentStep);
  const goNext = () => { if (stepIdx < BUILDER_STEPS.length - 1) setCurrentStep(BUILDER_STEPS[stepIdx + 1].key); };
  const goPrev = () => { if (stepIdx > 0) setCurrentStep(BUILDER_STEPS[stepIdx - 1].key); };

  const renderForm = () => {
    switch (currentStep) {
      case 'personal': return <PersonalInfoForm />;
      case 'summary': return <SummaryForm />;
      case 'experience': return <ExperienceForm />;
      case 'education': return <EducationForm />;
      case 'skills': return <SkillsForm />;
      case 'projects': return <ProjectsForm />;
      case 'certifications': return <CertificationsForm />;
      case 'templates': return <TemplateSelector />;
      default: return <PersonalInfoForm />;
    }
  };

  if (!mounted) return <div className="min-h-screen" />;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-20 flex flex-col">
        {/* Top Bar */}
        <div className="border-b border-white/[0.06] px-4 py-2 flex items-center justify-between glass-strong">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {BUILDER_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[step.icon] || FileText;
              const isActive = step.key === currentStep;
              const isDone = i < stepIdx;
              return (
                <button key={step.key} onClick={() => setCurrentStep(step.key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${isActive ? 'bg-indigo-500/20 text-indigo-300' : isDone ? 'text-emerald-400/70' : 'text-slate-500 hover:text-slate-300'}`}>
                  <Icon className="w-3.5 h-3.5" /> <span className="hidden sm:inline">{step.label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 ml-4 flex-shrink-0">
            <button onClick={handleSave} disabled={saving} className="text-xs px-3 py-1.5 rounded-lg glass-light text-slate-300 hover:text-white hover:bg-white/[0.08] transition-all flex items-center gap-1.5 disabled:opacity-50">
              {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : saved ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Save className="w-3 h-3" />}
              {saved ? 'Saved!' : 'Save'}
            </button>
            <div className="relative group">
              <div role="button" tabIndex={0} className="text-xs px-3 py-1.5 rounded-lg btn-premium flex items-center gap-1.5 cursor-pointer">
                <Download className="w-3 h-3" /> Export
              </div>
              <div className="absolute right-0 top-full mt-1 w-40 glass-strong rounded-xl overflow-hidden shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <button onClick={handleExportPDF} disabled={exporting} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-white/[0.06] flex items-center gap-2 disabled:opacity-50">
                  {exporting ? <Loader2 className="w-3 h-3 animate-spin" /> : '📄'} Export PDF
                </button>
                <button onClick={handleExportDOCX} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-white/[0.06] flex items-center gap-2">
                  📝 Export DOCX
                </button>
              </div>
            </div>
            <button onClick={() => setShowPreview(!showPreview)} className="text-xs p-1.5 rounded-lg glass-light text-slate-400 hover:text-white lg:hidden">
              {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Form Panel */}
          <div className={`${showPreview ? 'w-full lg:w-1/2' : 'w-full'} overflow-y-auto p-6 space-y-6`}>
            <motion.div key={currentStep} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              {renderForm()}
            </motion.div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <button onClick={goPrev} disabled={stepIdx === 0} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <span className="text-xs text-slate-600">Step {stepIdx + 1} of {BUILDER_STEPS.length}</span>
              <button onClick={goNext} disabled={stepIdx === BUILDER_STEPS.length - 1} className="flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Preview Panel */}
          {showPreview && (
            <div className="hidden lg:flex w-1/2 flex-col border-l border-white/[0.06] bg-slate-900/50">
              {/* Preview Controls */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06]">
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" /> Live Preview
                </span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setZoom(Math.max(0.3, zoom - 0.1))} className="p-1 rounded text-slate-500 hover:text-white"><ZoomOut className="w-4 h-4" /></button>
                  <span className="text-xs text-slate-500 w-12 text-center">{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(Math.min(1.2, zoom + 0.1))} className="p-1 rounded text-slate-500 hover:text-white"><ZoomIn className="w-4 h-4" /></button>
                </div>
              </div>
              {/* Preview Content */}
              <div className="flex-1 overflow-auto p-6 flex justify-center">
                <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }} className="transition-transform duration-200">
                  <div id="resume-preview-content" className="w-[210mm] min-h-[297mm] shadow-2xl shadow-black/30 rounded-lg overflow-hidden">
                    <ResumeTemplate data={resumeData} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
