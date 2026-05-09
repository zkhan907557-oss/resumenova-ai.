// ===== BUILDER LOGIC =====
let currentStep = 0;
let selectedTemplate = 'ats-professional';
let previewZoom = 1;
let resumeData = {
  personal:{}, summary:'', experience:[], education:[], skills:[], projects:[], certifications:[]
};
const AUTOSAVE_KEY = 'resumex_builder_data';

document.addEventListener('DOMContentLoaded', () => {
  loadTheme(); updateNavAuth(); initCursorGlow();
  loadSavedData();
  renderExperience(); renderEducation(); renderSkills();
  renderProjects(); renderCerts(); renderTemplatePicker();
  updateResume();
  // URL param template
  const params = new URLSearchParams(window.location.search);
  if (params.get('template')) { selectedTemplate = params.get('template'); updateResume(); highlightTemplate(); }
  // Step tab clicks
  document.querySelectorAll('.step-tab').forEach(tab => {
    tab.addEventListener('click', () => goStep(parseInt(tab.dataset.step)));
  });
  // Auto-save every 5s
  setInterval(autoSave, 5000);
});

function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  document.addEventListener('mousemove', e => { glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px'; });
}

// ===== STEP NAVIGATION =====
function goStep(step) {
  currentStep = step;
  document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.step-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.step-panel[data-step="${step}"]`)?.classList.add('active');
  document.querySelector(`.step-tab[data-step="${step}"]`)?.classList.add('active');
}

// ===== COLLECT DATA =====
function collectData() {
  resumeData.personal = {
    fullName: gv('fullName'), jobTitle: gv('jobTitle'), email: gv('email'),
    phone: gv('phone'), address: gv('address'), linkedin: gv('linkedin'),
    github: gv('github'), portfolio: gv('portfolio'), image: resumeData.personal.image||null
  };
  resumeData.summary = gv('summary');
  return resumeData;
}
function gv(id) { return document.getElementById(id)?.value||''; }

// ===== UPDATE PREVIEW =====
function updateResume() {
  collectData();
  const opts = {
    fontSize: parseFloat(document.getElementById('fontSize')?.value||10),
    fontFamily: document.getElementById('fontFamily')?.value||"'Inter',sans-serif",
    spacing: parseFloat(document.getElementById('lineSpacing')?.value||1.5),
    accentColor: document.getElementById('accentColor')?.value||'#6c5ce7'
  };
  const preview = document.getElementById('resumePreview');
  if (preview) preview.innerHTML = renderResumeTemplate(selectedTemplate, resumeData, opts);
}

// ===== IMAGE UPLOAD =====
function handleImageUpload(e) {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    resumeData.personal.image = ev.target.result;
    document.getElementById('imagePreview').innerHTML = `<img src="${ev.target.result}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;">`;
    updateResume();
  };
  reader.readAsDataURL(file);
}

// ===== EXPERIENCE =====
function addExperience() {
  resumeData.experience.push({ company:'', position:'', location:'', startDate:'', endDate:'', current:false, bullets:[''] });
  renderExperience(); updateResume();
}
function removeExperience(i) {
  resumeData.experience.splice(i,1); renderExperience(); updateResume();
}
function renderExperience() {
  const list = document.getElementById('experienceList'); if (!list) return;
  if (!resumeData.experience.length) { list.innerHTML='<div style="text-align:center;padding:30px;color:var(--text-muted);"><i class="fas fa-briefcase" style="font-size:2rem;margin-bottom:8px;display:block;"></i>No experience added yet.</div>'; return; }
  list.innerHTML = resumeData.experience.map((exp,i) => `
    <div class="entry-card" data-idx="${i}">
      <div class="entry-header"><span><i class="fas fa-grip-vertical"></i> ${exp.position||'New Position'}</span><button class="remove-btn" onclick="removeExperience(${i})"><i class="fas fa-trash"></i></button></div>
      <div class="form-row">
        <div class="form-group"><label>Position</label><input class="form-input" value="${esc(exp.position)}" oninput="resumeData.experience[${i}].position=this.value;updateResume();" placeholder="Software Engineer"></div>
        <div class="form-group"><label>Company</label><input class="form-input" value="${esc(exp.company)}" oninput="resumeData.experience[${i}].company=this.value;updateResume();" placeholder="Google"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Start Date</label><input class="form-input" type="month" value="${exp.startDate}" oninput="resumeData.experience[${i}].startDate=this.value;updateResume();"></div>
        <div class="form-group"><label>End Date</label><input class="form-input" type="month" value="${exp.endDate}" ${exp.current?'disabled':''} oninput="resumeData.experience[${i}].endDate=this.value;updateResume();">
          <label style="display:flex;align-items:center;gap:6px;margin-top:4px;font-size:0.8rem;cursor:pointer;"><input type="checkbox" ${exp.current?'checked':''} onchange="resumeData.experience[${i}].current=this.checked;resumeData.experience[${i}].endDate=this.checked?'Present':'';renderExperience();updateResume();"> Current</label>
        </div>
      </div>
      <div class="form-group"><label>Location</label><input class="form-input" value="${esc(exp.location)}" oninput="resumeData.experience[${i}].location=this.value;updateResume();" placeholder="San Francisco, CA"></div>
      <label style="font-size:0.85rem;font-weight:500;color:var(--text-secondary);margin-bottom:6px;display:block;">Key Achievements</label>
      <div class="bullet-list" id="bullets-${i}">
        ${(exp.bullets||[]).map((b,j)=>`
          <div class="bullet-item">
            <input class="form-input" value="${esc(b)}" oninput="resumeData.experience[${i}].bullets[${j}]=this.value;updateResume();" placeholder="Describe your achievement...">
            <div class="bullet-actions">
              <button class="ai-btn" onclick="enhanceBullet(${i},${j})" title="Enhance with AI"><i class="fas fa-wand-magic-sparkles"></i></button>
              <button onclick="removeBullet(${i},${j})" title="Remove"><i class="fas fa-minus"></i></button>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-secondary" onclick="addBullet(${i})" style="margin-top:6px;font-size:0.8rem;padding:6px 12px;"><i class="fas fa-plus"></i> Add Bullet</button>
    </div>
  `).join('');
}
function addBullet(i) { resumeData.experience[i].bullets.push(''); renderExperience(); }
function removeBullet(i,j) { resumeData.experience[i].bullets.splice(j,1); renderExperience(); updateResume(); }
async function enhanceBullet(i,j) {
  const text = resumeData.experience[i].bullets[j];
  if (!text) { showToast('Write something first to enhance','info'); return; }
  showToast('AI is enhancing...','info');
  const enhanced = await enhanceBulletPoint(text, resumeData.personal.jobTitle||'Professional');
  resumeData.experience[i].bullets[j] = enhanced;
  renderExperience(); updateResume();
  showToast('Bullet point enhanced!','success');
}

// ===== EDUCATION =====
function addEducation() {
  resumeData.education.push({ school:'', degree:'', gpa:'', startDate:'', endDate:'' });
  renderEducation(); updateResume();
}
function removeEducation(i) { resumeData.education.splice(i,1); renderEducation(); updateResume(); }
function renderEducation() {
  const list = document.getElementById('educationList'); if (!list) return;
  if (!resumeData.education.length) { list.innerHTML='<div style="text-align:center;padding:30px;color:var(--text-muted);"><i class="fas fa-graduation-cap" style="font-size:2rem;margin-bottom:8px;display:block;"></i>No education added yet.</div>'; return; }
  list.innerHTML = resumeData.education.map((edu,i) => `
    <div class="entry-card">
      <div class="entry-header"><span><i class="fas fa-grip-vertical"></i> ${edu.degree||'New Entry'}</span><button class="remove-btn" onclick="removeEducation(${i})"><i class="fas fa-trash"></i></button></div>
      <div class="form-row">
        <div class="form-group"><label>School</label><input class="form-input" value="${esc(edu.school)}" oninput="resumeData.education[${i}].school=this.value;updateResume();" placeholder="Stanford University"></div>
        <div class="form-group"><label>Degree</label><input class="form-input" value="${esc(edu.degree)}" oninput="resumeData.education[${i}].degree=this.value;updateResume();" placeholder="B.S. Computer Science"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>GPA</label><input class="form-input" value="${esc(edu.gpa)}" oninput="resumeData.education[${i}].gpa=this.value;updateResume();" placeholder="3.9/4.0"></div>
        <div class="form-group"><label>Duration</label>
          <div style="display:flex;gap:8px;">
            <input class="form-input" value="${esc(edu.startDate)}" oninput="resumeData.education[${i}].startDate=this.value;updateResume();" placeholder="2019">
            <input class="form-input" value="${esc(edu.endDate)}" oninput="resumeData.education[${i}].endDate=this.value;updateResume();" placeholder="2023">
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== SKILLS =====
function addSkill(skill) {
  const input = document.getElementById('skillInput');
  const s = skill || input?.value?.trim();
  if (!s) return;
  if (resumeData.skills.includes(s)) { showToast('Skill already added','info'); return; }
  resumeData.skills.push(s);
  if (input) input.value = '';
  renderSkills(); updateResume();
}
function removeSkill(i) { resumeData.skills.splice(i,1); renderSkills(); updateResume(); }
function renderSkills() {
  const container = document.getElementById('skillTags'); if (!container) return;
  container.innerHTML = resumeData.skills.map((s,i) => `
    <div class="skill-tag">${s}<button onclick="removeSkill(${i})">&times;</button></div>
  `).join('');
}
function showAISkills() {
  const suggestions = getSkillRecommendations(resumeData.personal.jobTitle||'software engineer', resumeData.skills);
  const container = document.getElementById('aiSkillSuggestions');
  container.style.display = 'flex';
  container.innerHTML = suggestions.map(s => `<div class="skill-suggestion" onclick="addSkill('${s}')">${s} <i class="fas fa-plus" style="font-size:0.7rem;"></i></div>`).join('');
  showToast('AI generated skill recommendations!','success');
}

// ===== PROJECTS =====
function addProject() {
  resumeData.projects.push({ name:'', description:'', github:'', live:'' });
  renderProjects(); updateResume();
}
function removeProject(i) { resumeData.projects.splice(i,1); renderProjects(); updateResume(); }
function renderProjects() {
  const list = document.getElementById('projectsList'); if (!list) return;
  if (!resumeData.projects.length) { list.innerHTML='<div style="text-align:center;padding:30px;color:var(--text-muted);"><i class="fas fa-diagram-project" style="font-size:2rem;margin-bottom:8px;display:block;"></i>No projects added yet.</div>'; return; }
  list.innerHTML = resumeData.projects.map((proj,i) => `
    <div class="entry-card">
      <div class="entry-header"><span><i class="fas fa-grip-vertical"></i> ${proj.name||'New Project'}</span><button class="remove-btn" onclick="removeProject(${i})"><i class="fas fa-trash"></i></button></div>
      <div class="form-group"><label>Project Name</label><input class="form-input" value="${esc(proj.name)}" oninput="resumeData.projects[${i}].name=this.value;updateResume();" placeholder="My Awesome Project"></div>
      <div class="form-group"><label>Description</label><textarea class="form-input" rows="2" oninput="resumeData.projects[${i}].description=this.value;updateResume();" placeholder="Brief description...">${esc(proj.description)}</textarea>
        <button class="btn btn-secondary" onclick="aiProjectDesc(${i})" style="margin-top:4px;font-size:0.8rem;padding:4px 10px;"><i class="fas fa-wand-magic-sparkles"></i> AI Describe</button>
      </div>
      <div class="form-row">
        <div class="form-group"><label>GitHub</label><input class="form-input" value="${esc(proj.github)}" oninput="resumeData.projects[${i}].github=this.value;updateResume();" placeholder="github.com/..."></div>
        <div class="form-group"><label>Live Demo</label><input class="form-input" value="${esc(proj.live)}" oninput="resumeData.projects[${i}].live=this.value;updateResume();" placeholder="demo.com"></div>
      </div>
    </div>
  `).join('');
}
async function aiProjectDesc(i) {
  const name = resumeData.projects[i].name;
  if (!name) { showToast('Add project name first','info'); return; }
  showToast('Generating description...','info');
  const desc = await generateProjectDescription(name, resumeData.skills.slice(0,4).join(', ')||'modern technologies');
  resumeData.projects[i].description = desc;
  renderProjects(); updateResume();
  showToast('Description generated!','success');
}

// ===== CERTIFICATIONS =====
function addCert() {
  resumeData.certifications.push({ name:'', issuer:'', date:'' });
  renderCerts(); updateResume();
}
function removeCert(i) { resumeData.certifications.splice(i,1); renderCerts(); updateResume(); }
function renderCerts() {
  const list = document.getElementById('certsList'); if (!list) return;
  if (!resumeData.certifications.length) { list.innerHTML='<div style="text-align:center;padding:30px;color:var(--text-muted);"><i class="fas fa-certificate" style="font-size:2rem;margin-bottom:8px;display:block;"></i>No certifications added yet.</div>'; return; }
  list.innerHTML = resumeData.certifications.map((cert,i) => `
    <div class="entry-card">
      <div class="entry-header"><span><i class="fas fa-grip-vertical"></i> ${cert.name||'New Cert'}</span><button class="remove-btn" onclick="removeCert(${i})"><i class="fas fa-trash"></i></button></div>
      <div class="form-group"><label>Name</label><input class="form-input" value="${esc(cert.name)}" oninput="resumeData.certifications[${i}].name=this.value;updateResume();" placeholder="AWS Solutions Architect"></div>
      <div class="form-row">
        <div class="form-group"><label>Issuer</label><input class="form-input" value="${esc(cert.issuer)}" oninput="resumeData.certifications[${i}].issuer=this.value;updateResume();" placeholder="Amazon Web Services"></div>
        <div class="form-group"><label>Date</label><input class="form-input" value="${esc(cert.date)}" oninput="resumeData.certifications[${i}].date=this.value;updateResume();" placeholder="2023"></div>
      </div>
    </div>
  `).join('');
}

// ===== AI SUMMARY =====
async function aiGenerateSummary() {
  const jobTitle = gv('jobTitle');
  if (!jobTitle) { showToast('Please enter a job title first','info'); return; }
  const btn = document.getElementById('aiSummaryBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...'; btn.disabled = true;
  const summary = await generateSummary({ jobTitle, experience:resumeData.experience, skills:resumeData.skills });
  document.getElementById('summary').value = summary;
  resumeData.summary = summary;
  updateResume();
  btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Generate with AI'; btn.disabled = false;
  showToast('AI summary generated!','success');
}

// ===== TEMPLATE PICKER =====
function renderTemplatePicker() {
  const picker = document.getElementById('templatePicker'); if (!picker) return;
  picker.innerHTML = TEMPLATES.map(t => `
    <div class="template-pick-card ${t.id===selectedTemplate?'selected':''}" onclick="selectTemplate('${t.id}')">
      <div class="template-pick-check"><i class="fas fa-check"></i></div>
      <div class="pick-preview"><div>${renderTemplatePreview(t)}</div></div>
      <div class="template-pick-name">${t.name}</div>
    </div>
  `).join('');
}
function selectTemplate(id) {
  selectedTemplate = id;
  highlightTemplate();
  updateResume();
  showToast('Template applied!','success');
}
function highlightTemplate() {
  document.querySelectorAll('.template-pick-card').forEach(c => c.classList.remove('selected'));
  document.querySelector(`.template-pick-card[onclick*="${selectedTemplate}"]`)?.classList.add('selected');
}
function updateAccentColor(val) {
  document.getElementById('accentColorHex').textContent = val;
  updateResume();
}

// ===== ZOOM =====
function zoomPreview(delta) {
  previewZoom = Math.max(0.5, Math.min(1.5, previewZoom+delta));
  const preview = document.getElementById('resumePreview');
  preview.style.transform = `scale(${previewZoom})`;
  document.getElementById('zoomLevel').textContent = Math.round(previewZoom*100)+'%';
}

// ===== EXPORT =====
function toggleExportMenu() {
  document.getElementById('exportMenu').classList.toggle('active');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.export-dropdown')) document.getElementById('exportMenu')?.classList.remove('active');
});

async function exportPDF() {
  showToast('Generating PDF...','info');
  const el = document.getElementById('resumePreview');
  try {
    const canvas = await html2canvas(el, { scale:2, useCORS:true, backgroundColor:'#ffffff' });
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p','mm','a4');
    const imgWidth = 210;
    const imgHeight = canvas.height * imgWidth / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }
    pdf.save((resumeData.personal.fullName||'resume').replace(/\s+/g,'_')+'_resume.pdf');
    showToast('PDF downloaded!','success');
    trackDownload('pdf');
  } catch(e) { console.error(e); showToast('Export failed','error'); }
}

async function exportPNG() {
  showToast('Generating PNG...','info');
  try {
    const canvas = await html2canvas(document.getElementById('resumePreview'), { scale:2, useCORS:true, backgroundColor:'#ffffff' });
    const link = document.createElement('a');
    link.download = (resumeData.personal.fullName||'resume').replace(/\s+/g,'_')+'_resume.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('PNG downloaded!','success');
    trackDownload('png');
  } catch(e) { showToast('Export failed','error'); }
}

function printResume() {
  const content = document.getElementById('resumePreview').innerHTML;
  const win = window.open('','','width=800,height=1000');
  win.document.write('<html><head><title>Print Resume</title></head><body>'+content+'</body></html>');
  win.document.close(); win.print();
}

function trackDownload(type) {
  const user = getCurrentUser();
  if (user) {
    const users = getUsers();
    const u = users.find(x=>x.id===user.id);
    if (u) { u.downloads = (u.downloads||0)+1; saveUsers(users); }
  }
}

// ===== ATS =====
function openATS() {
  collectData();
  const result = analyzeATS(resumeData);
  const color = result.score>=80?'#10b981':result.score>=50?'#f59e0b':'#ef4444';
  document.getElementById('atsResults').innerHTML = `
    <div class="ats-score-circle">
      <svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="60" fill="none" stroke="var(--border-color)" stroke-width="8"/>
        <circle cx="70" cy="70" r="60" fill="none" stroke="${color}" stroke-width="8" stroke-dasharray="${result.score*3.77} 377" stroke-linecap="round"/></svg>
      <div class="ats-score-number" style="color:${color};">${result.score}</div>
      <div class="ats-score-label">out of 100</div>
    </div>
    <div style="margin-top:16px;">
      ${result.suggestions.map(s => `<div class="ats-suggestion"><i class="fas ${s.type==='error'?'fa-circle-xmark':s.type==='warning'?'fa-triangle-exclamation':'fa-lightbulb'}" style="color:${s.type==='error'?'#ef4444':s.type==='warning'?'#f59e0b':'#6c5ce7'};"></i><span>${s.text}</span></div>`).join('')}
      ${result.suggestions.length===0?'<div class="ats-suggestion"><i class="fas fa-check-circle" style="color:#10b981;"></i><span>Your resume is well optimized!</span></div>':''}
    </div>`;
  document.getElementById('atsModal').classList.add('active');
}
function closeATS() { document.getElementById('atsModal').classList.remove('active'); }

// ===== COVER LETTER =====
function openCoverLetter() { document.getElementById('coverLetterModal').classList.add('active'); }
function closeCoverLetter() { document.getElementById('coverLetterModal').classList.remove('active'); }
async function generateCL() {
  const jobTitle = document.getElementById('clJobTitle').value||'the position';
  const company = document.getElementById('clCompany').value||'your company';
  const btn = document.getElementById('clGenBtn');
  btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Generating...'; btn.disabled=true;
  collectData();
  const cl = await generateCoverLetter(resumeData, jobTitle, company);
  document.getElementById('clOutput').value = cl;
  btn.innerHTML='<i class="fas fa-wand-magic-sparkles"></i> Generate Cover Letter'; btn.disabled=false;
  showToast('Cover letter generated!','success');
}
function copyCL() {
  const text = document.getElementById('clOutput').value;
  navigator.clipboard.writeText(text);
  showToast('Copied to clipboard!','success');
}

// ===== AUTO-SAVE =====
function autoSave() {
  collectData();
  localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ data:resumeData, template:selectedTemplate }));
}
function loadSavedData() {
  const saved = localStorage.getItem(AUTOSAVE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      resumeData = parsed.data || resumeData;
      selectedTemplate = parsed.template || selectedTemplate;
      // Populate form fields
      const p = resumeData.personal || {};
      setV('fullName', p.fullName); setV('jobTitle', p.jobTitle);
      setV('email', p.email); setV('phone', p.phone);
      setV('address', p.address); setV('linkedin', p.linkedin);
      setV('github', p.github); setV('portfolio', p.portfolio);
      setV('summary', resumeData.summary);
      if (p.image) document.getElementById('imagePreview').innerHTML = `<img src="${p.image}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;">`;
    } catch(e) { console.error('Load error:',e); }
  }
}
function setV(id,val) { const el=document.getElementById(id); if(el&&val) el.value=val; }
function esc(s) { return (s||'').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }
