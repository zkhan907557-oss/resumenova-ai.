// ===== FEATURES DATA =====
const FEATURES = [
  { icon:'fa-wand-magic-sparkles', title:'AI Resume Writer', desc:'Generate professional bullet points, summaries, and descriptions with GPT-4 powered AI.' },
  { icon:'fa-magnifying-glass-chart', title:'ATS Score Checker', desc:'Real-time ATS analysis with keyword optimization and formatting score out of 100.' },
  { icon:'fa-desktop', title:'Live Preview', desc:'See changes instantly as you type with our real-time preview panel.' },
  { icon:'fa-file-pdf', title:'Export PDF/DOCX', desc:'Download pixel-perfect resumes in PDF, DOCX, or PNG with one click.' },
  { icon:'fa-palette', title:'20+ Premium Templates', desc:'Professionally designed templates optimized for every industry and career level.' },
  { icon:'fa-envelope-open-text', title:'AI Cover Letters', desc:'Generate matching cover letters tailored to any job description.' },
  { icon:'fa-lightbulb', title:'Smart Suggestions', desc:'Get AI-powered recommendations for skills, keywords, and action verbs.' },
  { icon:'fa-layer-group', title:'Drag & Drop Builder', desc:'Reorder sections, add custom fields, and customize every detail.' },
  { icon:'fa-briefcase', title:'AI Job Matching', desc:'Get matched with relevant jobs based on your resume content.' },
  { icon:'fa-star', title:'Skill Recommendations', desc:'Discover trending skills in your field and add them with one click.' },
  { icon:'fa-shield-halved', title:'ATS-Safe Formatting', desc:'Every template passes through ATS systems used by top companies.' },
  { icon:'fa-cloud', title:'Auto-Save & Cloud', desc:'Your data is auto-saved and synced across all your devices securely.' }
];

// ===== TEMPLATE DATA =====
const TEMPLATES = [
  { id:'ats-professional', name:'ATS Professional', category:'Professional', free:true, colors:{ primary:'#1a365d', accent:'#2563eb', bg:'#ffffff' }},
  { id:'corporate-blue', name:'Corporate Blue', category:'Corporate', free:true, colors:{ primary:'#1e40af', accent:'#3b82f6', bg:'#f8fafc' }},
  { id:'modern-minimal', name:'Modern Minimal', category:'Minimal', free:true, colors:{ primary:'#18181b', accent:'#71717a', bg:'#ffffff' }},
  { id:'tech-neon', name:'Tech Neon', category:'Tech', free:false, colors:{ primary:'#0f172a', accent:'#22d3ee', bg:'#0f172a' }},
  { id:'luxury-gold', name:'Luxury Gold', category:'Luxury', free:false, colors:{ primary:'#1c1917', accent:'#d97706', bg:'#fffbeb' }},
  { id:'executive-dark', name:'Executive Dark', category:'Executive', free:false, colors:{ primary:'#f8fafc', accent:'#818cf8', bg:'#1e1b4b' }},
  { id:'startup-style', name:'Startup Style', category:'Startup', free:true, colors:{ primary:'#1e293b', accent:'#f43f5e', bg:'#ffffff' }},
  { id:'elegant-white', name:'Elegant White', category:'Elegant', free:true, colors:{ primary:'#334155', accent:'#94a3b8', bg:'#ffffff' }},
  { id:'creative-gradient', name:'Creative Gradient', category:'Creative', free:false, colors:{ primary:'#7c3aed', accent:'#ec4899', bg:'#faf5ff' }},
  { id:'glassmorphism', name:'Glassmorphism', category:'Modern', free:false, colors:{ primary:'#e2e8f0', accent:'#a78bfa', bg:'#1e1b4b' }},
  { id:'designer-portfolio', name:'Designer Portfolio', category:'Design', free:false, colors:{ primary:'#1a1a2e', accent:'#e94560', bg:'#ffffff' }},
  { id:'ai-futuristic', name:'AI Futuristic', category:'Tech', free:false, colors:{ primary:'#06b6d4', accent:'#8b5cf6', bg:'#020617' }},
  { id:'developer-resume', name:'Developer Resume', category:'Tech', free:true, colors:{ primary:'#16a34a', accent:'#22c55e', bg:'#f0fdf4' }},
  { id:'finance-resume', name:'Finance Resume', category:'Finance', free:false, colors:{ primary:'#0f4c5c', accent:'#0d9488', bg:'#f0fdfa' }},
  { id:'medical-resume', name:'Medical Resume', category:'Medical', free:false, colors:{ primary:'#1e3a5f', accent:'#0ea5e9', bg:'#f0f9ff' }},
  { id:'marketing-resume', name:'Marketing Resume', category:'Marketing', free:true, colors:{ primary:'#9333ea', accent:'#d946ef', bg:'#fdf4ff' }},
  { id:'fresher-resume', name:'Fresher Resume', category:'Entry', free:true, colors:{ primary:'#0369a1', accent:'#38bdf8', bg:'#f0f9ff' }},
  { id:'ceo-resume', name:'CEO Resume', category:'Executive', free:false, colors:{ primary:'#1c1917', accent:'#a16207', bg:'#fefce8' }},
  { id:'product-designer', name:'Product Designer', category:'Design', free:false, colors:{ primary:'#4f46e5', accent:'#a78bfa', bg:'#eef2ff' }},
  { id:'classic-ats', name:'Classic ATS', category:'Classic', free:true, colors:{ primary:'#1f2937', accent:'#4b5563', bg:'#ffffff' }}
];

// ===== PRICING DATA =====
const PRICING = [
  {
    name:'Free', price:'$0', period:'/forever', desc:'Perfect for getting started',
    features:['3 Resume Downloads','5 Free Templates','Basic AI Writer','ATS Score Check','PDF Export'],
    cta:'Get Started Free', popular:false
  },
  {
    name:'Pro', price:'$12', period:'/month', desc:'For serious job seekers',
    features:['Unlimited Downloads','All 20 Templates','Advanced AI Writer','Full ATS Analysis','PDF + DOCX Export','AI Cover Letters','Priority Support','Custom Colors & Fonts'],
    cta:'Start Pro Trial', popular:true
  },
  {
    name:'Enterprise', price:'$29', period:'/month', desc:'For teams and recruiters',
    features:['Everything in Pro','Team Collaboration','Admin Dashboard','API Access','Custom Branding','Bulk Export','Dedicated Support','Analytics Dashboard'],
    cta:'Contact Sales', popular:false
  }
];

// ===== TESTIMONIALS DATA =====
const TESTIMONIALS = [
  { name:'Sarah Chen', role:'Software Engineer at Google', text:'ResumeX AI helped me land my dream job at Google. The ATS optimization feature is incredible — my resume score went from 45 to 92!', initials:'SC' },
  { name:'James Wilson', role:'Marketing Director', text:'I\'ve tried Canva, Novoresume, and Kickresume. Nothing comes close to ResumeX AI. The AI writing suggestions are next level.', initials:'JW' },
  { name:'Priya Sharma', role:'UX Designer at Meta', text:'The templates are gorgeous and the live preview makes editing so intuitive. I recommended it to my entire bootcamp cohort.', initials:'PS' },
  { name:'Alex Rodriguez', role:'Data Scientist at Amazon', text:'The AI-generated bullet points perfectly captured my experience. Got 3 interview calls within a week of sending my new resume.', initials:'AR' },
  { name:'Emily Johnson', role:'Product Manager', text:'The cover letter generator saved me hours. Each letter was perfectly customized for the job description. Absolutely worth the Pro plan.', initials:'EJ' },
  { name:'Michael Park', role:'Recent Graduate', text:'As a fresher, I had no idea how to write a resume. ResumeX AI guided me through every step and I got hired within a month!', initials:'MP' }
];

// ===== SAMPLE RESUME DATA =====
const SAMPLE_RESUME = {
  personal: {
    fullName:'Alex Johnson', jobTitle:'Senior Software Engineer',
    email:'alex.johnson@email.com', phone:'+1 (555) 123-4567',
    address:'San Francisco, CA', linkedin:'linkedin.com/in/alexjohnson',
    github:'github.com/alexjohnson', portfolio:'alexjohnson.dev',
    image: null
  },
  summary: 'Innovative Senior Software Engineer with 7+ years of experience building scalable web applications. Expert in React, Node.js, and cloud architectures. Led teams of 5-12 engineers at high-growth startups, delivering products used by 2M+ users. Passionate about clean code, performance optimization, and mentoring junior developers.',
  experience: [
    {
      company:'TechCorp Inc.', position:'Senior Software Engineer', location:'San Francisco, CA',
      startDate:'2022-01', endDate:'Present', current:true,
      bullets:[
        'Led development of microservices architecture serving 2M+ daily active users, reducing API latency by 40%',
        'Mentored team of 8 junior developers, implementing code review processes that reduced bugs by 35%',
        'Architected real-time notification system using WebSockets and Redis, handling 500K concurrent connections'
      ]
    },
    {
      company:'StartupXYZ', position:'Full Stack Developer', location:'New York, NY',
      startDate:'2019-06', endDate:'2021-12', current:false,
      bullets:[
        'Built responsive web application from scratch using React and Node.js, serving 100K+ monthly users',
        'Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes',
        'Optimized database queries resulting in 60% improvement in page load times'
      ]
    }
  ],
  education: [
    { school:'Stanford University', degree:'M.S. Computer Science', gpa:'3.9/4.0', startDate:'2017', endDate:'2019' },
    { school:'UC Berkeley', degree:'B.S. Computer Science', gpa:'3.8/4.0', startDate:'2013', endDate:'2017' }
  ],
  skills: ['JavaScript','TypeScript','React','Node.js','Python','AWS','Docker','Kubernetes','PostgreSQL','MongoDB','GraphQL','Redis','Git','CI/CD','System Design'],
  projects: [
    { name:'OpenSource CMS', description:'Built an open-source CMS with React and GraphQL used by 5000+ developers worldwide.', github:'github.com/alexj/os-cms', live:'oscms.dev' },
    { name:'AI Code Reviewer', description:'Created an AI-powered code review tool that automatically suggests improvements and catches bugs.', github:'github.com/alexj/ai-reviewer', live:'' }
  ],
  certifications: [
    { name:'AWS Solutions Architect Professional', issuer:'Amazon Web Services', date:'2023' },
    { name:'Google Cloud Professional Developer', issuer:'Google', date:'2022' }
  ]
};
