import { ResumeData } from '@/types/resume';

export interface ATSResult {
  score: number;
  sections: {
    name: string;
    score: number;
    maxScore: number;
    feedback: string[];
    status: 'excellent' | 'good' | 'warning' | 'critical';
  }[];
  keywords: { word: string; found: boolean }[];
  overallFeedback: string;
}

const ATS_KEYWORDS = [
  'managed', 'developed', 'led', 'created', 'implemented', 'designed',
  'analyzed', 'improved', 'achieved', 'collaborated', 'delivered', 'optimized',
  'increased', 'reduced', 'built', 'launched', 'trained', 'coordinated',
];

export function analyzeResume(data: ResumeData, jobDescription?: string): ATSResult {
  const sections: ATSResult['sections'] = [];
  let totalScore = 0;
  let totalMax = 0;

  // 1. Personal Info (20 pts)
  const personalMax = 20;
  let personalScore = 0;
  const personalFeedback: string[] = [];
  if (data.personalInfo.fullName) personalScore += 4;
  else personalFeedback.push('Add your full name');
  if (data.personalInfo.email) personalScore += 4;
  else personalFeedback.push('Add your email address');
  if (data.personalInfo.phone) personalScore += 3;
  else personalFeedback.push('Add your phone number');
  if (data.personalInfo.location) personalScore += 3;
  else personalFeedback.push('Add your location');
  if (data.personalInfo.jobTitle) personalScore += 3;
  else personalFeedback.push('Add your job title');
  if (data.personalInfo.linkedin) personalScore += 3;
  else personalFeedback.push('Add your LinkedIn URL for better credibility');
  if (personalFeedback.length === 0) personalFeedback.push('Contact information is complete!');
  sections.push({
    name: 'Contact Information',
    score: personalScore,
    maxScore: personalMax,
    feedback: personalFeedback,
    status: personalScore >= 16 ? 'excellent' : personalScore >= 10 ? 'good' : personalScore >= 5 ? 'warning' : 'critical',
  });
  totalScore += personalScore;
  totalMax += personalMax;

  // 2. Summary (15 pts)
  const summaryMax = 15;
  let summaryScore = 0;
  const summaryFeedback: string[] = [];
  if (data.summary) {
    const wordCount = data.summary.split(/\s+/).length;
    if (wordCount >= 20 && wordCount <= 80) {
      summaryScore += 10;
      summaryFeedback.push('Summary length is ideal');
    } else if (wordCount > 0) {
      summaryScore += 5;
      summaryFeedback.push(wordCount < 20 ? 'Summary is too short — aim for 20-80 words' : 'Summary is too long — aim for 20-80 words');
    }
    const hasActionVerbs = ATS_KEYWORDS.some(k => data.summary.toLowerCase().includes(k));
    if (hasActionVerbs) {
      summaryScore += 5;
    } else {
      summaryFeedback.push('Add action verbs like "managed", "developed", "led"');
    }
  } else {
    summaryFeedback.push('Add a professional summary — it increases callbacks by 36%');
  }
  sections.push({
    name: 'Professional Summary',
    score: summaryScore,
    maxScore: summaryMax,
    feedback: summaryFeedback,
    status: summaryScore >= 12 ? 'excellent' : summaryScore >= 8 ? 'good' : summaryScore >= 4 ? 'warning' : 'critical',
  });
  totalScore += summaryScore;
  totalMax += summaryMax;

  // 3. Experience (25 pts)
  const expMax = 25;
  let expScore = 0;
  const expFeedback: string[] = [];
  if (data.experience.length > 0) {
    expScore += 5;
    data.experience.forEach((exp) => {
      if (exp.company && exp.position) expScore += 2;
      if (exp.startDate) expScore += 1;
      if (exp.description && exp.description.length > 30) expScore += 2;
      if (exp.highlights && exp.highlights.length > 0) expScore += 2;
    });
    expScore = Math.min(expScore, expMax);
    const hasMetrics = data.experience.some(e => /\d+%|\d+x|\$\d+|\d+\+/.test(e.description + e.highlights.join(' ')));
    if (hasMetrics) {
      expFeedback.push('Great job including quantifiable metrics!');
    } else {
      expFeedback.push('Add numbers and metrics (e.g., "increased sales by 25%")');
    }
  } else {
    expFeedback.push('Add work experience — this is the most important section');
  }
  sections.push({
    name: 'Work Experience',
    score: expScore,
    maxScore: expMax,
    feedback: expFeedback,
    status: expScore >= 20 ? 'excellent' : expScore >= 12 ? 'good' : expScore >= 6 ? 'warning' : 'critical',
  });
  totalScore += expScore;
  totalMax += expMax;

  // 4. Education (15 pts)
  const eduMax = 15;
  let eduScore = 0;
  const eduFeedback: string[] = [];
  if (data.education.length > 0) {
    eduScore += 5;
    data.education.forEach((edu) => {
      if (edu.institution && edu.degree) eduScore += 3;
      if (edu.field) eduScore += 2;
      if (edu.startDate || edu.endDate) eduScore += 1;
    });
    eduScore = Math.min(eduScore, eduMax);
    if (eduFeedback.length === 0) eduFeedback.push('Education section looks good');
  } else {
    eduFeedback.push('Add your education background');
  }
  sections.push({
    name: 'Education',
    score: eduScore,
    maxScore: eduMax,
    feedback: eduFeedback,
    status: eduScore >= 12 ? 'excellent' : eduScore >= 8 ? 'good' : eduScore >= 4 ? 'warning' : 'critical',
  });
  totalScore += eduScore;
  totalMax += eduMax;

  // 5. Skills (15 pts)
  const skillMax = 15;
  let skillScore = 0;
  const skillFeedback: string[] = [];
  if (data.skills.length > 0) {
    skillScore += Math.min(data.skills.length * 2, 12);
    if (data.skills.length >= 5) {
      skillScore += 3;
      skillFeedback.push('Good number of skills listed');
    } else {
      skillFeedback.push('Add more skills — aim for at least 5-10');
    }
  } else {
    skillFeedback.push('Add relevant skills to your resume');
  }
  skillScore = Math.min(skillScore, skillMax);
  sections.push({
    name: 'Skills',
    score: skillScore,
    maxScore: skillMax,
    feedback: skillFeedback,
    status: skillScore >= 12 ? 'excellent' : skillScore >= 8 ? 'good' : skillScore >= 4 ? 'warning' : 'critical',
  });
  totalScore += skillScore;
  totalMax += skillMax;

  // 6. Formatting (10 pts)
  const fmtMax = 10;
  let fmtScore = 6; // baseline for using the builder
  const fmtFeedback: string[] = ['Using a professional ATS-friendly template'];
  if (data.templateId) fmtScore += 2;
  if (data.fontFamily) fmtScore += 2;
  fmtScore = Math.min(fmtScore, fmtMax);
  sections.push({
    name: 'Formatting & ATS Compatibility',
    score: fmtScore,
    maxScore: fmtMax,
    feedback: fmtFeedback,
    status: fmtScore >= 8 ? 'excellent' : fmtScore >= 5 ? 'good' : 'warning',
  });
  totalScore += fmtScore;
  totalMax += fmtMax;

  // Keyword matching
  const resumeText = [
    data.personalInfo.fullName, data.personalInfo.jobTitle, data.summary,
    ...data.experience.map(e => `${e.position} ${e.company} ${e.description} ${e.highlights.join(' ')}`),
    ...data.education.map(e => `${e.degree} ${e.field} ${e.institution}`),
    ...data.skills.map(s => s.name),
    ...data.projects.map(p => `${p.name} ${p.description} ${p.technologies.join(' ')}`),
  ].join(' ').toLowerCase();

  const keywordsToCheck = jobDescription
    ? jobDescription.toLowerCase().split(/\W+/).filter(w => w.length > 3).slice(0, 20)
    : ATS_KEYWORDS;

  const keywords = [...new Set(keywordsToCheck)].map(word => ({
    word,
    found: resumeText.includes(word),
  }));

  const finalScore = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;
  const overallFeedback = finalScore >= 85
    ? 'Excellent! Your resume is well-optimized for ATS systems.'
    : finalScore >= 65
    ? 'Good progress! A few improvements will make your resume stand out more.'
    : finalScore >= 40
    ? 'Your resume needs some work. Focus on adding more content to key sections.'
    : 'Your resume needs significant improvement. Start by completing all major sections.';

  return { score: finalScore, sections, keywords, overallFeedback };
}
