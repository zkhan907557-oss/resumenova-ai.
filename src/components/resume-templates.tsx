'use client';

import { ResumeData } from '@/types/resume';

interface TemplateProps {
  data: ResumeData;
  className?: string;
}

function fmtDate(d: string) {
  if (!d) return '';
  const dt = new Date(d);
  return dt.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function ProfessionalClean({ data, className = '' }: TemplateProps) {
  const c = data.themeColor || '#4f46e5';
  return (
    <div className={`bg-white text-slate-800 p-8 font-sans text-[10px] leading-relaxed ${className}`}>
      <div className="border-b-2 pb-3 mb-4" style={{ borderColor: c }}>
        <h1 className="text-2xl font-bold" style={{ color: c }}>{data.personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm font-medium text-slate-600 mt-0.5">{data.personalInfo.jobTitle}</p>
        <div className="flex flex-wrap gap-3 mt-2 text-[9px] text-slate-500">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
        </div>
      </div>
      {data.summary && <div className="mb-4"><h2 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: c }}>Summary</h2><p className="text-slate-600">{data.summary}</p></div>}
      {data.experience.length > 0 && <div className="mb-4"><h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: c }}>Experience</h2>{data.experience.map(exp => (<div key={exp.id} className="mb-3"><div className="flex justify-between"><div><p className="font-semibold text-slate-900">{exp.position}</p><p className="text-slate-600">{exp.company}</p></div><span className="text-[9px] text-slate-400">{fmtDate(exp.startDate)} – {exp.current ? 'Present' : fmtDate(exp.endDate)}</span></div>{exp.description && <p className="text-slate-600 mt-1">{exp.description}</p>}{exp.highlights.filter(h=>h).map((h,i)=><p key={i} className="text-slate-600 pl-3">• {h}</p>)}</div>))}</div>}
      {data.education.length > 0 && <div className="mb-4"><h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: c }}>Education</h2>{data.education.map(edu => (<div key={edu.id} className="mb-2"><p className="font-semibold text-slate-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p><p className="text-slate-500 text-[9px]">{edu.institution} | {fmtDate(edu.endDate)}</p></div>))}</div>}
      {data.skills.length > 0 && <div className="mb-4"><h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: c }}>Skills</h2><div className="flex flex-wrap gap-1.5">{data.skills.map(s => <span key={s.id} className="px-2 py-0.5 rounded text-[9px] font-medium" style={{ backgroundColor: c+'15', color: c }}>{s.name}</span>)}</div></div>}
      {data.projects.length > 0 && <div className="mb-4"><h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: c }}>Projects</h2>{data.projects.map(p => <div key={p.id} className="mb-2"><p className="font-semibold text-slate-900">{p.name}</p><p className="text-slate-600">{p.description}</p></div>)}</div>}
      {data.certifications.length > 0 && <div><h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: c }}>Certifications</h2>{data.certifications.map(cert => <p key={cert.id} className="text-slate-700 mb-1">{cert.name}{cert.issuer ? ` — ${cert.issuer}` : ''}</p>)}</div>}
    </div>
  );
}

function ModernMinimal({ data, className = '' }: TemplateProps) {
  const c = data.themeColor || '#0ea5e9';
  return (
    <div className={`bg-white text-slate-800 font-sans text-[10px] leading-relaxed ${className}`}>
      <div className="flex"><div className="w-1.5 self-stretch rounded-l" style={{ backgroundColor: c }} /><div className="flex-1 p-8">
        <h1 className="text-2xl font-extrabold text-slate-900">{data.personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm font-medium mt-0.5" style={{ color: c }}>{data.personalInfo.jobTitle}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-[9px] text-slate-500">{data.personalInfo.email && <span>{data.personalInfo.email}</span>}{data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}{data.personalInfo.location && <span>{data.personalInfo.location}</span>}</div>
        {data.summary && <div className="mt-4 pt-3 border-t border-slate-200"><p className="text-slate-600 italic">{data.summary}</p></div>}
        {data.experience.length > 0 && <div className="mt-5"><h2 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Experience</h2>{data.experience.map(exp => <div key={exp.id} className="mb-3 pl-3 border-l-2" style={{ borderColor: c+'40' }}><p className="font-bold text-slate-900">{exp.position}</p><p className="text-[9px]" style={{ color: c }}>{exp.company} | {fmtDate(exp.startDate)} – {exp.current ? 'Present' : fmtDate(exp.endDate)}</p>{exp.description && <p className="text-slate-600 mt-1">{exp.description}</p>}{exp.highlights.filter(h=>h).map((h,i)=><p key={i} className="text-slate-600 mt-0.5">▸ {h}</p>)}</div>)}</div>}
        {data.education.length > 0 && <div className="mt-5"><h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: c }}>Education</h2>{data.education.map(edu => <div key={edu.id} className="mb-2"><p className="font-bold text-slate-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p><p className="text-slate-500 text-[9px]">{edu.institution} | {fmtDate(edu.endDate)}</p></div>)}</div>}
        {data.skills.length > 0 && <div className="mt-5"><h2 className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: c }}>Skills</h2><div className="flex flex-wrap gap-1.5">{data.skills.map(s => <span key={s.id} className="px-2 py-0.5 rounded-full border text-[9px]" style={{ borderColor: c+'40', color: c }}>{s.name}</span>)}</div></div>}
      </div></div>
    </div>
  );
}

function ExecutiveBold({ data, className = '' }: TemplateProps) {
  const c = data.themeColor || '#1e293b';
  return (
    <div className={`bg-white text-slate-800 font-sans text-[10px] leading-relaxed ${className}`}>
      <div className="p-6 text-white" style={{ backgroundColor: c }}>
        <h1 className="text-2xl font-black tracking-tight">{data.personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm font-medium opacity-80 mt-1">{data.personalInfo.jobTitle}</p>
        <div className="flex flex-wrap gap-3 mt-3 text-[9px] opacity-70">{data.personalInfo.email && <span>{data.personalInfo.email}</span>}{data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}{data.personalInfo.location && <span>• {data.personalInfo.location}</span>}</div>
      </div>
      <div className="p-6">
        {data.summary && <div className="mb-5 p-3 bg-slate-50 rounded border-l-4" style={{ borderColor: c }}><p className="text-slate-600">{data.summary}</p></div>}
        {data.experience.length > 0 && <div className="mb-5"><h2 className="text-sm font-black uppercase tracking-wider mb-3" style={{ color: c }}>Experience</h2>{data.experience.map(exp => <div key={exp.id} className="mb-4"><div className="flex justify-between"><p className="font-bold text-slate-900">{exp.position}</p><span className="text-[9px] text-slate-400">{fmtDate(exp.startDate)} – {exp.current ? 'Present' : fmtDate(exp.endDate)}</span></div><p className="font-semibold" style={{ color: c }}>{exp.company}</p>{exp.description && <p className="text-slate-600 mt-1">{exp.description}</p>}{exp.highlights.filter(h=>h).map((h,i)=><p key={i} className="text-slate-600 pl-3">■ {h}</p>)}</div>)}</div>}
        {data.skills.length > 0 && <div><h2 className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: c }}>Skills</h2><div className="flex flex-wrap gap-1">{data.skills.map(s => <span key={s.id} className="px-2 py-0.5 text-[9px] font-medium rounded text-white" style={{ backgroundColor: c }}>{s.name}</span>)}</div></div>}
      </div>
    </div>
  );
}

function CreativeDev({ data, className = '' }: TemplateProps) {
  const c = data.themeColor || '#8b5cf6';
  return (
    <div className={`bg-white text-slate-800 font-sans text-[10px] leading-relaxed ${className}`}>
      <div className="grid grid-cols-[1fr_2.5fr]">
        <div className="p-5 text-white min-h-full" style={{ backgroundColor: c }}>
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold mb-3">{(data.personalInfo.fullName || 'U')[0]}</div>
          <h1 className="text-sm font-bold">{data.personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-[9px] opacity-80 mt-1">{data.personalInfo.jobTitle}</p>
          <div className="mt-4 space-y-1 text-[8px] opacity-80">{data.personalInfo.email && <p>✉ {data.personalInfo.email}</p>}{data.personalInfo.phone && <p>☎ {data.personalInfo.phone}</p>}{data.personalInfo.location && <p>📍 {data.personalInfo.location}</p>}</div>
          {data.skills.length > 0 && <div className="mt-5"><h3 className="text-[9px] font-bold uppercase opacity-70 mb-2">Skills</h3>{data.skills.map(s => <div key={s.id} className="mb-1.5"><p className="text-[9px]">{s.name}</p><div className="w-full h-1 bg-white/20 rounded mt-0.5"><div className="h-full bg-white/70 rounded" style={{ width: `${s.level*20}%` }}/></div></div>)}</div>}
        </div>
        <div className="p-6">
          {data.summary && <div className="mb-4 pb-3 border-b border-slate-200"><h2 className="text-[9px] font-bold uppercase tracking-widest mb-1" style={{ color: c }}>About</h2><p className="text-slate-600">{data.summary}</p></div>}
          {data.experience.length > 0 && <div className="mb-4"><h2 className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: c }}>Experience</h2>{data.experience.map(exp => <div key={exp.id} className="mb-3"><p className="font-bold text-slate-900">{exp.position}</p><p className="text-[9px]" style={{ color: c }}>{exp.company} | {fmtDate(exp.startDate)} – {exp.current ? 'Present' : fmtDate(exp.endDate)}</p>{exp.description && <p className="text-slate-600 mt-1">{exp.description}</p>}</div>)}</div>}
          {data.education.length > 0 && <div><h2 className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: c }}>Education</h2>{data.education.map(edu => <div key={edu.id} className="mb-2"><p className="font-bold text-slate-900">{edu.degree}</p><p className="text-slate-500 text-[9px]">{edu.institution}</p></div>)}</div>}
        </div>
      </div>
    </div>
  );
}

export const TEMPLATES = [
  { id: 'professional-clean', name: 'Professional Clean', category: 'ATS Professional', description: 'Clean layout optimized for ATS', premium: false, popular: true, new: false, colors: ['#4f46e5','#0f766e','#be185d','#1e293b'] },
  { id: 'modern-minimal', name: 'Modern Minimal', category: 'Modern Minimal', description: 'Sleek side-accent with whitespace', premium: false, popular: true, new: false, colors: ['#0ea5e9','#10b981','#f59e0b','#6366f1'] },
  { id: 'executive-bold', name: 'Executive Bold', category: 'Executive Luxury', description: 'Dark header for senior professionals', premium: true, popular: true, new: false, colors: ['#1e293b','#4f46e5','#0f766e','#9333ea'] },
  { id: 'creative-dev', name: 'Creative Developer', category: 'Developer', description: 'Two-column layout with skill bars', premium: true, popular: false, new: true, colors: ['#8b5cf6','#06b6d4','#f43f5e','#10b981'] },
];

export default function ResumeTemplate({ data, className = '' }: TemplateProps) {
  switch (data.templateId) {
    case 'modern-minimal': return <ModernMinimal data={data} className={className} />;
    case 'executive-bold': return <ExecutiveBold data={data} className={className} />;
    case 'creative-dev': return <CreativeDev data={data} className={className} />;
    default: return <ProfessionalClean data={data} className={className} />;
  }
}
