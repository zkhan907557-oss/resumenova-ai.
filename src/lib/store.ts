'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeData, DEFAULT_RESUME_DATA, BuilderStep } from '@/types/resume';
import { generateId } from '@/lib/utils';

interface ResumeStore {
  resumeData: ResumeData;
  currentStep: BuilderStep;
  savedResumes: { id: string; name: string; data: ResumeData; updatedAt: string }[];
  currentResumeId: string | null;
  apiKeys: { openai: string; gemini: string };
  isAuthenticated: boolean;
  user: { name: string; email: string; avatar?: string } | null;
  
  // Actions
  setResumeData: (data: Partial<ResumeData>) => void;
  setCurrentStep: (step: BuilderStep) => void;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  setSummary: (summary: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<ResumeData['experience'][0]>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<ResumeData['education'][0]>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, data: Partial<ResumeData['skills'][0]>) => void;
  removeSkill: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, data: Partial<ResumeData['projects'][0]>) => void;
  removeProject: (id: string) => void;
  addCertification: () => void;
  updateCertification: (id: string, data: Partial<ResumeData['certifications'][0]>) => void;
  removeCertification: (id: string) => void;
  setTemplate: (templateId: string) => void;
  setThemeColor: (color: string) => void;
  setFontFamily: (font: string) => void;
  saveResume: (name?: string) => Promise<void>;
  loadResume: (id: string) => void;
  deleteResume: (id: string) => Promise<void>;
  newResume: () => void;
  setApiKeys: (keys: Partial<{ openai: string; gemini: string }>) => void;
  login: (user: { name: string; email: string; avatar?: string }) => Promise<void>;
  logout: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      resumeData: DEFAULT_RESUME_DATA,
      currentStep: 'personal',
      savedResumes: [],
      currentResumeId: null,
      apiKeys: { openai: '', gemini: '' },
      isAuthenticated: false,
      user: null,

      setResumeData: (data) =>
        set((state) => ({
          resumeData: { ...state.resumeData, ...data },
        })),

      setCurrentStep: (step) => set({ currentStep: step }),

      updatePersonalInfo: (info) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...info },
          },
        })),

      setSummary: (summary) =>
        set((state) => ({
          resumeData: { ...state.resumeData, summary },
        })),

      addExperience: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: [
              ...state.resumeData.experience,
              {
                id: generateId(),
                company: '',
                position: '',
                location: '',
                startDate: '',
                endDate: '',
                current: false,
                description: '',
                highlights: [],
              },
            ],
          },
        })),

      updateExperience: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.map((exp) =>
              exp.id === id ? { ...exp, ...data } : exp
            ),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.filter((exp) => exp.id !== id),
          },
        })),

      addEducation: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [
              ...state.resumeData.education,
              {
                id: generateId(),
                institution: '',
                degree: '',
                field: '',
                location: '',
                startDate: '',
                endDate: '',
                gpa: '',
                highlights: [],
              },
            ],
          },
        })),

      updateEducation: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((edu) =>
              edu.id === id ? { ...edu, ...data } : edu
            ),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((edu) => edu.id !== id),
          },
        })),

      addSkill: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: [
              ...state.resumeData.skills,
              { id: generateId(), name: '', level: 3, category: 'Technical' },
            ],
          },
        })),

      updateSkill: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((skill) =>
              skill.id === id ? { ...skill, ...data } : skill
            ),
          },
        })),

      removeSkill: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.filter((skill) => skill.id !== id),
          },
        })),

      addProject: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: [
              ...state.resumeData.projects,
              {
                id: generateId(),
                name: '',
                description: '',
                technologies: [],
                link: '',
                github: '',
                startDate: '',
                endDate: '',
              },
            ],
          },
        })),

      updateProject: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((proj) =>
              proj.id === id ? { ...proj, ...data } : proj
            ),
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.filter((proj) => proj.id !== id),
          },
        })),

      addCertification: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: [
              ...state.resumeData.certifications,
              {
                id: generateId(),
                name: '',
                issuer: '',
                date: '',
                expiry: '',
                credentialId: '',
                link: '',
              },
            ],
          },
        })),

      updateCertification: (id, data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: state.resumeData.certifications.map((cert) =>
              cert.id === id ? { ...cert, ...data } : cert
            ),
          },
        })),

      removeCertification: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: state.resumeData.certifications.filter((cert) => cert.id !== id),
          },
        })),

      setTemplate: (templateId) =>
        set((state) => ({
          resumeData: { ...state.resumeData, templateId },
        })),

      setThemeColor: (color) =>
        set((state) => ({
          resumeData: { ...state.resumeData, themeColor: color },
        })),

      setFontFamily: (font) =>
        set((state) => ({
          resumeData: { ...state.resumeData, fontFamily: font },
        })),

      saveResume: async (name) => {
        const state = get();
        const id = state.currentResumeId || generateId();
        const resumeName = name || state.resumeData.personalInfo.fullName || 'Untitled Resume';
        
        const entry = {
          id,
          name: resumeName,
          data: state.resumeData,
          updatedAt: new Date().toISOString(),
        };

        set((s) => {
          const existing = s.savedResumes.findIndex((r) => r.id === id);
          if (existing >= 0) {
            const updated = [...s.savedResumes];
            updated[existing] = entry;
            return { savedResumes: updated, currentResumeId: id };
          }
          return { savedResumes: [...s.savedResumes, entry], currentResumeId: id };
        });

        // Sync to Supabase if authenticated
        if (state.isAuthenticated && state.user?.email) {
          try {
            const { supabase } = await import('./supabase');
            await supabase.from('resumes').upsert({
              id,
              user_email: state.user.email,
              name: resumeName,
              data: state.resumeData,
              updated_at: entry.updatedAt
            });
          } catch (e) {
            console.error('Failed to sync to Supabase', e);
          }
        }
      },

      loadResume: (id) => {
        const state = get();
        const resume = state.savedResumes.find((r) => r.id === id);
        if (resume) {
          set({ resumeData: resume.data, currentResumeId: id });
        }
      },

      deleteResume: async (id) => {
        set((state) => ({
          savedResumes: state.savedResumes.filter((r) => r.id !== id),
          currentResumeId: state.currentResumeId === id ? null : state.currentResumeId,
        }));
        
        const state = get();
        if (state.isAuthenticated && state.user?.email) {
          try {
            const { supabase } = await import('./supabase');
            await supabase.from('resumes').delete().match({ id, user_email: state.user.email });
          } catch (e) {
            console.error('Failed to delete from Supabase', e);
          }
        }
      },

      newResume: () =>
        set({
          resumeData: DEFAULT_RESUME_DATA,
          currentResumeId: null,
          currentStep: 'personal',
        }),

      setApiKeys: (keys) =>
        set((state) => ({
          apiKeys: { ...state.apiKeys, ...keys },
        })),

      login: async (user) => {
        set({ isAuthenticated: true, user });
        try {
          const { supabase } = await import('./supabase');
          const { data } = await supabase.from('resumes').select('*').eq('user_email', user.email);
          if (data && data.length > 0) {
            const resumes = data.map(d => ({
              id: d.id,
              name: d.name,
              data: d.data,
              updatedAt: d.updated_at
            }));
            set({ savedResumes: resumes });
          }
        } catch (e) {
          console.error('Failed to load resumes from Supabase', e);
        }
      },
      logout: () => set({ isAuthenticated: false, user: null, savedResumes: [], currentResumeId: null, resumeData: DEFAULT_RESUME_DATA }),
    }),
    {
      name: 'resumenova-storage',
      partialize: (state) => ({
        resumeData: state.resumeData,
        savedResumes: state.savedResumes,
        currentResumeId: state.currentResumeId,
        apiKeys: state.apiKeys,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);
