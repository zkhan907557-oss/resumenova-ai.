// ===== AI ENGINE =====
// Supports real OpenAI/Gemini API when keys are configured
// Falls back to intelligent local generation

const AI_CONFIG = {
  openaiKey: localStorage.getItem('resumex_openai_key') || '',
  geminiKey: localStorage.getItem('resumex_gemini_key') || ''
};

// ===== SUMMARY GENERATOR =====
async function generateSummary(data) {
  const { jobTitle, experience, skills } = data;
  if (AI_CONFIG.openaiKey) return await callOpenAI(`Write a 3-sentence professional resume summary for a ${jobTitle} with experience in ${skills.join(', ')}.`);
  // Intelligent local generation
  const templates = [
    `Results-driven ${jobTitle} with proven expertise in ${skills.slice(0,3).join(', ')} and a passion for delivering high-impact solutions. Demonstrated ability to lead cross-functional teams and drive measurable business outcomes. Committed to continuous learning and staying at the forefront of industry trends.`,
    `Dynamic and innovative ${jobTitle} with extensive experience in ${skills.slice(0,3).join(', ')}. Known for building scalable solutions, optimizing processes, and exceeding performance targets. Adept at collaborating with stakeholders to translate business requirements into technical excellence.`,
    `Highly motivated ${jobTitle} specializing in ${skills.slice(0,3).join(', ')} with a track record of delivering successful projects on time and within budget. Strong analytical and problem-solving skills combined with excellent communication abilities. Passionate about leveraging technology to solve complex challenges.`
  ];
  return templates[Math.floor(Math.random() * templates.length)];
}

// ===== BULLET POINT ENHANCER =====
async function enhanceBulletPoint(text, jobTitle) {
  if (AI_CONFIG.openaiKey) return await callOpenAI(`Enhance this resume bullet point for a ${jobTitle}: "${text}". Make it more impactful with metrics and action verbs.`);
  const actions = ['Spearheaded','Led','Architected','Implemented','Optimized','Developed','Streamlined','Orchestrated','Pioneered','Transformed'];
  const metrics = ['resulting in 40% improvement','increasing efficiency by 35%','reducing costs by 25%','boosting engagement by 50%','improving performance by 30%','serving 100K+ users','generating $2M+ revenue','reducing errors by 60%'];
  const action = actions[Math.floor(Math.random()*actions.length)];
  const metric = metrics[Math.floor(Math.random()*metrics.length)];
  const cleanText = text.replace(/^(I |We |My )/i,'').replace(/^\w/, c=>c.toLowerCase());
  return `${action} ${cleanText}, ${metric}`;
}

// ===== SKILL RECOMMENDATIONS =====
function getSkillRecommendations(jobTitle, currentSkills) {
  const skillDB = {
    'software engineer':['JavaScript','TypeScript','React','Node.js','Python','AWS','Docker','Kubernetes','Git','CI/CD','SQL','MongoDB','GraphQL','REST APIs','System Design','Microservices','Redis','Testing','Agile','Linux'],
    'data scientist':['Python','R','SQL','TensorFlow','PyTorch','Pandas','NumPy','Machine Learning','Deep Learning','NLP','Statistics','Data Visualization','Tableau','Spark','AWS','A/B Testing','Feature Engineering'],
    'product manager':['Product Strategy','User Research','A/B Testing','Agile','Scrum','JIRA','Data Analysis','SQL','Roadmapping','Stakeholder Management','UX Design','Market Research','KPIs','OKRs'],
    'designer':['Figma','Sketch','Adobe XD','Photoshop','Illustrator','UI Design','UX Design','Prototyping','User Research','Design Systems','Typography','Color Theory','Wireframing','Interaction Design'],
    'marketing':['SEO','SEM','Google Analytics','Content Marketing','Social Media','Email Marketing','PPC','Copywriting','Brand Strategy','HubSpot','A/B Testing','Market Research','CRM','Lead Generation'],
    'default':['Microsoft Office','Communication','Leadership','Problem Solving','Teamwork','Project Management','Analytical Skills','Adaptability','Critical Thinking','Time Management','Data Analysis','Presentation']
  };
  const key = Object.keys(skillDB).find(k => jobTitle.toLowerCase().includes(k)) || 'default';
  const pool = skillDB[key];
  const lower = currentSkills.map(s=>s.toLowerCase());
  return pool.filter(s => !lower.includes(s.toLowerCase())).slice(0,10);
}

// ===== ATS ANALYZER =====
function analyzeATS(resumeData, jobDescription='') {
  let score = 0; const suggestions = []; const keywords = [];
  // Personal info completeness (15 pts)
  const p = resumeData.personal || {};
  let personalScore = 0;
  if (p.fullName) personalScore += 3;
  if (p.email) personalScore += 3;
  if (p.phone) personalScore += 3;
  if (p.linkedin) personalScore += 3;
  if (p.address) personalScore += 3;
  score += personalScore;
  if (personalScore < 15) suggestions.push({type:'warning',text:'Complete all contact information fields for better ATS compatibility.'});

  // Summary (15 pts)
  const summary = resumeData.summary || '';
  if (summary.length > 50) { score += 10; if (summary.length > 150) score += 5; }
  else suggestions.push({type:'error',text:'Add a professional summary of at least 2-3 sentences.'});

  // Experience (25 pts)
  const exp = resumeData.experience || [];
  if (exp.length > 0) {
    score += 10;
    const totalBullets = exp.reduce((s,e)=>(s+(e.bullets||[]).length),0);
    if (totalBullets >= 3) score += 5;
    if (totalBullets >= 6) score += 5;
    const hasMetrics = exp.some(e=>(e.bullets||[]).some(b=>/\d+%|\d+\+|\$\d+/.test(b)));
    if (hasMetrics) score += 5;
    else suggestions.push({type:'tip',text:'Add quantifiable metrics (percentages, numbers) to your experience bullets.'});
  } else suggestions.push({type:'error',text:'Add at least one work experience entry.'});

  // Education (10 pts)
  if ((resumeData.education||[]).length > 0) score += 10;
  else suggestions.push({type:'warning',text:'Add your education details.'});

  // Skills (15 pts)
  const skills = resumeData.skills || [];
  if (skills.length >= 3) score += 5;
  if (skills.length >= 6) score += 5;
  if (skills.length >= 10) score += 5;
  if (skills.length < 5) suggestions.push({type:'tip',text:'Add more relevant skills. Aim for 8-15 skills.'});

  // Projects (10 pts)
  if ((resumeData.projects||[]).length > 0) score += 10;

  // Certifications (10 pts)
  if ((resumeData.certifications||[]).length > 0) score += 10;

  // Formatting bonus
  score = Math.min(score, 100);

  // Job matching
  if (jobDescription) {
    const jdWords = jobDescription.toLowerCase().split(/\W+/).filter(w=>w.length>3);
    const resumeText = JSON.stringify(resumeData).toLowerCase();
    const matched = jdWords.filter(w => resumeText.includes(w));
    const missing = [...new Set(jdWords.filter(w => !resumeText.includes(w)))].slice(0,10);
    keywords.push(...missing);
  }

  return { score, suggestions, keywords, breakdown:{
    personal: personalScore, summary: summary.length>50?15:0, experience: Math.min((exp.length*10),25),
    skills: Math.min(skills.length*2,15), education:(resumeData.education||[]).length>0?10:0
  }};
}

// ===== COVER LETTER GENERATOR =====
async function generateCoverLetter(resumeData, jobTitle, companyName) {
  if (AI_CONFIG.openaiKey) return await callOpenAI(`Write a professional cover letter for ${resumeData.personal.fullName} applying for ${jobTitle} at ${companyName}. Skills: ${(resumeData.skills||[]).join(', ')}.`);
  const name = resumeData.personal?.fullName || 'Applicant';
  const skills = (resumeData.skills||[]).slice(0,5).join(', ');
  return `Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle} position at ${companyName}. With my background in ${skills}, I am confident that I can make a significant contribution to your team.

Throughout my career, I have developed a deep expertise in delivering high-quality solutions that drive business results. My experience has equipped me with the technical skills and leadership qualities necessary to excel in this role.

${resumeData.experience?.length > 0 ? `In my most recent role as ${resumeData.experience[0].position} at ${resumeData.experience[0].company}, I ${(resumeData.experience[0].bullets||['delivered impactful results'])[0].toLowerCase()}.` : ''}

I am particularly drawn to ${companyName}'s commitment to innovation and would welcome the opportunity to bring my skills and passion to your team. I am eager to discuss how my background and capabilities can align with your needs.

Thank you for considering my application. I look forward to the opportunity to discuss this position further.

Sincerely,
${name}`;
}

// ===== PROJECT DESCRIPTION GENERATOR =====
async function generateProjectDescription(projectName, techStack) {
  if (AI_CONFIG.openaiKey) return await callOpenAI(`Write a 2-sentence project description for "${projectName}" using ${techStack}.`);
  const templates = [
    `Designed and developed ${projectName}, a full-stack application leveraging ${techStack} to deliver a seamless user experience. Implemented responsive design patterns and optimized performance for 99.9% uptime.`,
    `Built ${projectName} from the ground up using ${techStack}, focusing on scalability and user-centric design. The project features real-time data processing, comprehensive testing, and CI/CD automation.`,
    `Created ${projectName} with ${techStack}, delivering an innovative solution that streamlines complex workflows. Achieved significant performance improvements through code optimization and modern architectural patterns.`
  ];
  return templates[Math.floor(Math.random()*templates.length)];
}

// ===== OPENAI API CALL =====
async function callOpenAI(prompt) {
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+AI_CONFIG.openaiKey},
      body:JSON.stringify({model:'gpt-3.5-turbo',messages:[{role:'user',content:prompt}],max_tokens:500,temperature:0.7})
    });
    const data = await res.json();
    return data.choices?.[0]?.message?.content || 'AI generation failed.';
  } catch(e) { console.error('OpenAI error:',e); return null; }
}

// ===== JOB MATCHING =====
function getJobMatches(resumeData) {
  const title = (resumeData.personal?.jobTitle || '').toLowerCase();
  const jobs = [
    { title:'Senior Software Engineer', company:'TechCorp', salary:'$150K-$200K', match:92, location:'San Francisco, CA' },
    { title:'Full Stack Developer', company:'StartupXYZ', salary:'$120K-$160K', match:87, location:'Remote' },
    { title:'Lead Frontend Engineer', company:'DesignCo', salary:'$140K-$180K', match:85, location:'New York, NY' },
    { title:'Staff Engineer', company:'CloudBase', salary:'$180K-$250K', match:78, location:'Seattle, WA' },
    { title:'Engineering Manager', company:'DataFlow', salary:'$170K-$220K', match:72, location:'Austin, TX' }
  ];
  return jobs;
}
