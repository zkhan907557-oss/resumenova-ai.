'use client';

import { useState } from 'react';
import { Plus, Trash2, Sparkles, Loader2, GripVertical } from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { callAI, getWriteSummaryPrompt, getImproveTextPrompt, getSuggestSkillsPrompt } from '@/lib/ai';

export function PersonalInfoForm() {
  const { resumeData, updatePersonalInfo } = useResumeStore();
  const p = resumeData.personalInfo;
  const field = (label: string, key: keyof typeof p, placeholder: string, type = 'text') => (
    <div key={key}>
      <label className="block text-xs font-medium text-slate-400 mb-1">{label}</label>
      <input type={type} placeholder={placeholder} value={p[key] || ''} onChange={e => updatePersonalInfo({ [key]: e.target.value })} className="input-premium text-sm py-2.5" />
    </div>
  );
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white">Personal Information</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {field('Full Name', 'fullName', 'John Doe')}
        {field('Job Title', 'jobTitle', 'Software Engineer')}
        {field('Email', 'email', 'john@example.com', 'email')}
        {field('Phone', 'phone', '(555) 123-4567', 'tel')}
        {field('Location', 'location', 'San Francisco, CA')}
        {field('LinkedIn', 'linkedin', 'linkedin.com/in/johndoe')}
        {field('Website', 'website', 'johndoe.com')}
        {field('GitHub', 'github', 'github.com/johndoe')}
      </div>
    </div>
  );
}

export function SummaryForm() {
  const { resumeData, setSummary, apiKeys } = useResumeStore();
  const [loading, setLoading] = useState(false);
  const handleAI = async () => {
    setLoading(true);
    const prompt = getWriteSummaryPrompt(resumeData.personalInfo.jobTitle, resumeData.experience.map(e => e.position + ' at ' + e.company).join(', '));
    const result = await callAI(prompt, apiKeys);
    setSummary(result);
    setLoading(false);
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Professional Summary</h2>
        <button onClick={handleAI} disabled={loading} className="text-xs px-3 py-1.5 rounded-lg glass-light text-indigo-300 hover:bg-indigo-500/10 transition-colors flex items-center gap-1.5 disabled:opacity-50">
          {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />} AI Write
        </button>
      </div>
      <textarea value={resumeData.summary} onChange={e => setSummary(e.target.value)} placeholder="Write a compelling professional summary..." rows={5} className="input-premium text-sm resize-none" />
      <p className="text-xs text-slate-500">{resumeData.summary.split(/\s+/).filter(Boolean).length} words • Aim for 20-80 words</p>
    </div>
  );
}

export function ExperienceForm() {
  const { resumeData, addExperience, updateExperience, removeExperience } = useResumeStore();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Work Experience</h2>
        <button onClick={addExperience} className="text-xs px-3 py-1.5 rounded-lg glass-light text-emerald-300 hover:bg-emerald-500/10 transition-colors flex items-center gap-1.5">
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
      {resumeData.experience.length === 0 && <p className="text-sm text-slate-500 py-8 text-center">No experience added yet. Click &quot;Add&quot; to get started.</p>}
      {resumeData.experience.map((exp, idx) => (
        <div key={exp.id} className="glass-light rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-500"><GripVertical className="w-4 h-4" /><span className="text-xs font-medium">Experience {idx + 1}</span></div>
            <button onClick={() => removeExperience(exp.id)} className="p-1 rounded text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <input placeholder="Position" value={exp.position} onChange={e => updateExperience(exp.id, { position: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="Company" value={exp.company} onChange={e => updateExperience(exp.id, { company: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="Location" value={exp.location} onChange={e => updateExperience(exp.id, { location: e.target.value })} className="input-premium text-sm py-2" />
            <div className="flex gap-2 items-center">
              <input type="month" value={exp.startDate} onChange={e => updateExperience(exp.id, { startDate: e.target.value })} className="input-premium text-sm py-2 flex-1" />
              <span className="text-slate-500 text-xs">to</span>
              <input type="month" value={exp.endDate} disabled={exp.current} onChange={e => updateExperience(exp.id, { endDate: e.target.value })} className="input-premium text-sm py-2 flex-1 disabled:opacity-40" />
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
            <input type="checkbox" checked={exp.current} onChange={e => updateExperience(exp.id, { current: e.target.checked, endDate: '' })} className="rounded" /> Currently working here
          </label>
          <textarea placeholder="Description and achievements..." value={exp.description} onChange={e => updateExperience(exp.id, { description: e.target.value })} rows={3} className="input-premium text-sm resize-none" />
        </div>
      ))}
    </div>
  );
}

export function EducationForm() {
  const { resumeData, addEducation, updateEducation, removeEducation } = useResumeStore();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Education</h2>
        <button onClick={addEducation} className="text-xs px-3 py-1.5 rounded-lg glass-light text-emerald-300 hover:bg-emerald-500/10 transition-colors flex items-center gap-1.5">
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
      {resumeData.education.length === 0 && <p className="text-sm text-slate-500 py-8 text-center">No education added yet.</p>}
      {resumeData.education.map((edu, idx) => (
        <div key={edu.id} className="glass-light rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Education {idx + 1}</span>
            <button onClick={() => removeEducation(edu.id)} className="p-1 rounded text-red-400 hover:bg-red-500/10"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <input placeholder="Institution" value={edu.institution} onChange={e => updateEducation(edu.id, { institution: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="Degree" value={edu.degree} onChange={e => updateEducation(edu.id, { degree: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="Field of Study" value={edu.field} onChange={e => updateEducation(edu.id, { field: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="GPA" value={edu.gpa} onChange={e => updateEducation(edu.id, { gpa: e.target.value })} className="input-premium text-sm py-2" />
            <input type="month" value={edu.startDate} onChange={e => updateEducation(edu.id, { startDate: e.target.value })} className="input-premium text-sm py-2" />
            <input type="month" value={edu.endDate} onChange={e => updateEducation(edu.id, { endDate: e.target.value })} className="input-premium text-sm py-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillsForm() {
  const { resumeData, addSkill, updateSkill, removeSkill, apiKeys } = useResumeStore();
  const [loading, setLoading] = useState(false);
  const handleAISuggest = async () => {
    setLoading(true);
    const prompt = getSuggestSkillsPrompt(resumeData.personalInfo.jobTitle, resumeData.skills.map(s => s.name));
    const result = await callAI(prompt, apiKeys);
    const suggestions = result.split(',').map(s => s.trim()).filter(Boolean);
    suggestions.forEach(name => {
      if (name && !resumeData.skills.some(s => s.name.toLowerCase() === name.toLowerCase())) {
        addSkill();
        setTimeout(() => {
          const store = useResumeStore.getState();
          const lastSkill = store.resumeData.skills[store.resumeData.skills.length - 1];
          if (lastSkill) updateSkill(lastSkill.id, { name });
        }, 50);
      }
    });
    setLoading(false);
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Skills</h2>
        <div className="flex gap-2">
          <button onClick={handleAISuggest} disabled={loading} className="text-xs px-3 py-1.5 rounded-lg glass-light text-indigo-300 hover:bg-indigo-500/10 transition-colors flex items-center gap-1.5 disabled:opacity-50">
            {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />} AI Suggest
          </button>
          <button onClick={addSkill} className="text-xs px-3 py-1.5 rounded-lg glass-light text-emerald-300 hover:bg-emerald-500/10 transition-colors flex items-center gap-1.5">
            <Plus className="w-3 h-3" /> Add
          </button>
        </div>
      </div>
      {resumeData.skills.length === 0 && <p className="text-sm text-slate-500 py-8 text-center">No skills added yet.</p>}
      <div className="grid sm:grid-cols-2 gap-3">
        {resumeData.skills.map(skill => (
          <div key={skill.id} className="glass-light rounded-xl p-3 flex items-center gap-3">
            <input placeholder="Skill name" value={skill.name} onChange={e => updateSkill(skill.id, { name: e.target.value })} className="input-premium text-sm py-1.5 flex-1" />
            <select value={skill.level} onChange={e => updateSkill(skill.id, { level: Number(e.target.value) })} className="input-premium text-sm py-1.5 w-20">
              {[1,2,3,4,5].map(l => <option key={l} value={l}>{l}/5</option>)}
            </select>
            <button onClick={() => removeSkill(skill.id)} className="p-1 text-red-400 hover:bg-red-500/10 rounded"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsForm() {
  const { resumeData, addProject, updateProject, removeProject } = useResumeStore();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Projects</h2>
        <button onClick={addProject} className="text-xs px-3 py-1.5 rounded-lg glass-light text-emerald-300 hover:bg-emerald-500/10 transition-colors flex items-center gap-1.5">
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
      {resumeData.projects.length === 0 && <p className="text-sm text-slate-500 py-8 text-center">No projects added yet.</p>}
      {resumeData.projects.map((proj, idx) => (
        <div key={proj.id} className="glass-light rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Project {idx + 1}</span>
            <button onClick={() => removeProject(proj.id)} className="p-1 rounded text-red-400 hover:bg-red-500/10"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <input placeholder="Project Name" value={proj.name} onChange={e => updateProject(proj.id, { name: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="Technologies (comma separated)" value={proj.technologies.join(', ')} onChange={e => updateProject(proj.id, { technologies: e.target.value.split(',').map(t => t.trim()) })} className="input-premium text-sm py-2" />
          </div>
          <textarea placeholder="Project description..." value={proj.description} onChange={e => updateProject(proj.id, { description: e.target.value })} rows={2} className="input-premium text-sm resize-none" />
          <div className="grid sm:grid-cols-2 gap-3">
            <input placeholder="Live URL" value={proj.link} onChange={e => updateProject(proj.id, { link: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="GitHub URL" value={proj.github} onChange={e => updateProject(proj.id, { github: e.target.value })} className="input-premium text-sm py-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CertificationsForm() {
  const { resumeData, addCertification, updateCertification, removeCertification } = useResumeStore();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Certifications</h2>
        <button onClick={addCertification} className="text-xs px-3 py-1.5 rounded-lg glass-light text-emerald-300 hover:bg-emerald-500/10 transition-colors flex items-center gap-1.5">
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
      {resumeData.certifications.length === 0 && <p className="text-sm text-slate-500 py-8 text-center">No certifications added yet.</p>}
      {resumeData.certifications.map((cert, idx) => (
        <div key={cert.id} className="glass-light rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Certification {idx + 1}</span>
            <button onClick={() => removeCertification(cert.id)} className="p-1 rounded text-red-400 hover:bg-red-500/10"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <input placeholder="Certification Name" value={cert.name} onChange={e => updateCertification(cert.id, { name: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="Issuing Organization" value={cert.issuer} onChange={e => updateCertification(cert.id, { issuer: e.target.value })} className="input-premium text-sm py-2" />
            <input type="month" value={cert.date} onChange={e => updateCertification(cert.id, { date: e.target.value })} className="input-premium text-sm py-2" />
            <input placeholder="Credential ID" value={cert.credentialId} onChange={e => updateCertification(cert.id, { credentialId: e.target.value })} className="input-premium text-sm py-2" />
          </div>
        </div>
      ))}
    </div>
  );
}
