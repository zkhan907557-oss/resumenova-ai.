// ===== TEMPLATE RENDERER =====
// Renders real, editable resume templates from data

function isColorDark(hex) {
  if (!hex) return false;
  hex = hex.replace('#','');
  if (hex.length === 3) hex = hex.split('').map(c=>c+c).join('');
  const r = parseInt(hex.substr(0,2),16);
  const g = parseInt(hex.substr(2,2),16);
  const b = parseInt(hex.substr(4,2),16);
  const luminance = (0.299*r + 0.587*g + 0.114*b) / 255;
  return luminance < 0.5;
}

function renderTemplatePreview(template) {
  const c = template.colors;
  const isDark = isColorDark(c.bg);
  const text = isDark ? '#e2e8f0' : '#1e293b';
  const sub = isDark ? '#94a3b8' : '#64748b';
  return `<div style="font-family:'Inter',sans-serif;font-size:10px;color:${text};background:${c.bg};padding:24px;min-height:400px;line-height:1.5;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;border-bottom:2px solid ${c.accent};padding-bottom:12px;">
      <div style="width:40px;height:40px;border-radius:50%;background:${c.accent};display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:14px;flex-shrink:0;">AJ</div>
      <div><div style="font-size:16px;font-weight:800;color:${c.primary === c.bg ? text : c.primary};">Alex Johnson</div>
      <div style="font-size:10px;color:${c.accent};font-weight:600;">Senior Software Engineer</div></div>
    </div>
    <div style="font-size:8px;color:${sub};margin-bottom:10px;line-height:1.5;">Results-driven engineer with 7+ years of experience building scalable web applications.</div>
    <div style="font-size:9px;font-weight:700;color:${text};margin-bottom:6px;padding-bottom:4px;border-bottom:1px solid ${c.accent};text-transform:uppercase;letter-spacing:0.5px;">Experience</div>
    <div style="margin-bottom:8px;">
      <div style="font-weight:600;font-size:9px;color:${c.primary === c.bg ? text : c.primary};">Senior Software Engineer</div>
      <div style="font-size:8px;color:${c.accent};">TechCorp Inc. · 2022 — Present</div>
    </div>
    <div style="font-size:9px;font-weight:700;color:${text};margin-bottom:6px;padding-bottom:4px;border-bottom:1px solid ${c.accent};text-transform:uppercase;letter-spacing:0.5px;">Skills</div>
    <div style="display:flex;flex-wrap:wrap;gap:3px;">
      ${['React','Node.js','Python','AWS'].map(s=>`<span style="padding:2px 8px;border-radius:50px;font-size:7px;background:${c.accent}15;color:${c.accent};border:1px solid ${c.accent}30;">${s}</span>`).join('')}
    </div>
  </div>`;
}

function renderResumeTemplate(templateId, data, options={}) {
  const template = TEMPLATES.find(t=>t.id===templateId) || TEMPLATES[0];
  const c = template.colors;
  const opts = { fontSize: options.fontSize||10, fontFamily: options.fontFamily||"'Inter',sans-serif", spacing: options.spacing||1.5, accentColor: options.accentColor||c.accent, ...options };
  const isDark = isColorDark(c.bg);
  const text = isDark ? '#e2e8f0' : '#1e293b';
  const sub = isDark ? '#94a3b8' : '#64748b';
  const bg = c.bg;
  const primary = c.primary === c.bg ? text : c.primary;

  const p = data.personal || {};
  const initials = (p.fullName||'AJ').split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);

  // Build sections
  let html = `<div class="resume-render" style="font-family:${opts.fontFamily};font-size:${opts.fontSize}px;color:${text};background:${bg};padding:40px;line-height:${opts.spacing};min-height:1120px;max-width:800px;margin:0 auto;">`;

  // === HEADER ===
  if (templateId === 'executive-dark' || templateId === 'ai-futuristic' || templateId === 'glassmorphism') {
    html += `<div style="background:${isDark?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.03)'};border-radius:12px;padding:28px;margin-bottom:24px;border:1px solid ${isDark?'rgba(255,255,255,0.1)':'rgba(0,0,0,0.06)'};">`;
  }
  html += `<div style="display:flex;align-items:center;gap:20px;margin-bottom:20px;${templateId.includes('dark')||templateId.includes('futuristic')||templateId==='glassmorphism'?'':'border-bottom:3px solid '+opts.accentColor+';padding-bottom:20px;'}">`;
  if (p.image) {
    html += `<img src="${p.image}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid ${opts.accentColor};">`;
  } else {
    html += `<div style="width:72px;height:72px;border-radius:50%;background:${opts.accentColor};display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:1.4rem;flex-shrink:0;">${initials}</div>`;
  }
  html += `<div style="flex:1;"><h1 style="font-size:${opts.fontSize*2.2}px;font-weight:800;color:${primary};margin:0 0 4px;">${p.fullName||'Your Name'}</h1>`;
  html += `<div style="font-size:${opts.fontSize*1.2}px;color:${opts.accentColor};font-weight:600;margin-bottom:8px;">${p.jobTitle||'Job Title'}</div>`;
  html += `<div style="display:flex;flex-wrap:wrap;gap:12px;font-size:${opts.fontSize*0.9}px;color:${sub};">`;
  if (p.email) html += `<span>✉ ${p.email}</span>`;
  if (p.phone) html += `<span>📞 ${p.phone}</span>`;
  if (p.address) html += `<span>📍 ${p.address}</span>`;
  if (p.linkedin) html += `<span>🔗 ${p.linkedin}</span>`;
  if (p.github) html += `<span>💻 ${p.github}</span>`;
  html += `</div></div></div>`;
  if (templateId === 'executive-dark' || templateId === 'ai-futuristic' || templateId === 'glassmorphism') html += `</div>`;

  // === SUMMARY ===
  if (data.summary) {
    html += sectionHeading('Professional Summary', opts.accentColor, text, opts.fontSize);
    html += `<p style="color:${sub};font-size:${opts.fontSize}px;line-height:1.7;margin-bottom:20px;">${data.summary}</p>`;
  }

  // === EXPERIENCE ===
  if (data.experience?.length) {
    html += sectionHeading('Work Experience', opts.accentColor, text, opts.fontSize);
    data.experience.forEach(exp => {
      html += `<div style="margin-bottom:16px;">`;
      html += `<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;">`;
      html += `<div style="font-weight:700;font-size:${opts.fontSize*1.1}px;color:${primary};">${exp.position||''}</div>`;
      html += `<div style="font-size:${opts.fontSize*0.85}px;color:${sub};">${formatDate(exp.startDate)} — ${exp.current?'Present':formatDate(exp.endDate)}</div></div>`;
      html += `<div style="font-size:${opts.fontSize*0.95}px;color:${opts.accentColor};font-weight:500;margin-bottom:6px;">${exp.company||''}${exp.location?' · '+exp.location:''}</div>`;
      if (exp.bullets?.length) {
        html += `<ul style="margin:0;padding-left:18px;">`;
        exp.bullets.forEach(b => { if(b) html += `<li style="font-size:${opts.fontSize*0.95}px;color:${sub};margin-bottom:3px;line-height:1.6;">${b}</li>`; });
        html += `</ul>`;
      }
      html += `</div>`;
    });
  }

  // === EDUCATION ===
  if (data.education?.length) {
    html += sectionHeading('Education', opts.accentColor, text, opts.fontSize);
    data.education.forEach(edu => {
      html += `<div style="margin-bottom:12px;display:flex;justify-content:space-between;flex-wrap:wrap;">`;
      html += `<div><div style="font-weight:700;font-size:${opts.fontSize*1.05}px;color:${primary};">${edu.degree||''}</div>`;
      html += `<div style="font-size:${opts.fontSize*0.9}px;color:${sub};">${edu.school||''}${edu.gpa?' · GPA: '+edu.gpa:''}</div></div>`;
      html += `<div style="font-size:${opts.fontSize*0.85}px;color:${sub};">${edu.startDate||''} — ${edu.endDate||''}</div></div>`;
    });
  }

  // === SKILLS ===
  if (data.skills?.length) {
    html += sectionHeading('Skills', opts.accentColor, text, opts.fontSize);
    html += `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px;">`;
    data.skills.forEach(s => {
      html += `<span style="padding:4px 12px;border-radius:50px;font-size:${opts.fontSize*0.85}px;background:${opts.accentColor}15;color:${opts.accentColor};border:1px solid ${opts.accentColor}30;font-weight:500;">${s}</span>`;
    });
    html += `</div>`;
  }

  // === PROJECTS ===
  if (data.projects?.length) {
    html += sectionHeading('Projects', opts.accentColor, text, opts.fontSize);
    data.projects.forEach(proj => {
      html += `<div style="margin-bottom:12px;">`;
      html += `<div style="font-weight:700;font-size:${opts.fontSize*1.05}px;color:${primary};">${proj.name||''}</div>`;
      if (proj.description) html += `<div style="font-size:${opts.fontSize*0.9}px;color:${sub};margin-bottom:4px;">${proj.description}</div>`;
      const links = [];
      if (proj.github) links.push(`GitHub: ${proj.github}`);
      if (proj.live) links.push(`Live: ${proj.live}`);
      if (links.length) html += `<div style="font-size:${opts.fontSize*0.8}px;color:${opts.accentColor};">${links.join(' · ')}</div>`;
      html += `</div>`;
    });
  }

  // === CERTIFICATIONS ===
  if (data.certifications?.length) {
    html += sectionHeading('Certifications', opts.accentColor, text, opts.fontSize);
    data.certifications.forEach(cert => {
      html += `<div style="margin-bottom:8px;display:flex;justify-content:space-between;flex-wrap:wrap;">`;
      html += `<div><span style="font-weight:600;color:${primary};">${cert.name||''}</span><span style="color:${sub};font-size:${opts.fontSize*0.9}px;"> — ${cert.issuer||''}</span></div>`;
      html += `<div style="font-size:${opts.fontSize*0.85}px;color:${sub};">${cert.date||''}</div></div>`;
    });
  }

  html += `</div>`;
  return html;
}

function sectionHeading(title, accentColor, textColor, fontSize) {
  return `<div style="font-size:${fontSize*1.15}px;font-weight:700;color:${textColor};margin:20px 0 10px;padding-bottom:6px;border-bottom:2px solid ${accentColor};display:flex;align-items:center;gap:8px;text-transform:uppercase;letter-spacing:0.5px;">${title}</div>`;
}

function formatDate(d) {
  if (!d) return '';
  if (d === 'Present') return 'Present';
  const parts = d.split('-');
  if (parts.length === 2) {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return months[parseInt(parts[1])-1]+' '+parts[0];
  }
  return d;
}
