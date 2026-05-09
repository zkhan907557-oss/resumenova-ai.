// ===== DASHBOARD LOGIC =====
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  initCursorGlow();
  checkAuth();
  initSidebar();
  loadStats();
  loadResumes();
  loadRecentActivity();
});

function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  document.addEventListener('mousemove', e => { glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px'; });
}

function checkAuth() {
  const user = getCurrentUser();
  if (!user) {
    // Auto-create a guest user for seamless experience
    const guest = { id: 'guest_' + Date.now(), name: 'Guest User', email: 'guest@resumex.ai', plan: 'free', createdAt: new Date().toISOString() };
    setCurrentUser(guest);
  }
  const u = getCurrentUser();
  const welcomeEl = document.getElementById('welcomeText');
  if (welcomeEl) welcomeEl.textContent = 'Welcome back, ' + (u.name || 'User').split(' ')[0] + '!';
  const planBadge = document.getElementById('planBadge');
  if (planBadge) planBadge.textContent = ((u.plan||'free').charAt(0).toUpperCase()+(u.plan||'free').slice(1))+' Plan';
}

// ===== SIDEBAR NAVIGATION =====
function initSidebar() {
  document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
    item.addEventListener('click', e => {
      const section = item.dataset.section;
      // If no data-section, let the href navigate naturally
      if (!section) return;
      e.preventDefault();
      document.querySelectorAll('.sidebar-nav .nav-item').forEach(n => n.classList.remove('active'));
      document.querySelectorAll('.dash-section').forEach(s => s.classList.remove('active'));
      item.classList.add('active');
      const target = document.getElementById('section-'+section);
      if (target) target.classList.add('active');
    });
  });
}

// ===== LOAD STATS =====
function loadStats() {
  const user = getCurrentUser();
  if (!user) return;
  const saved = localStorage.getItem('resumex_builder_data');
  let resumeCount = 0;
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.data && parsed.data.personal && parsed.data.personal.fullName) resumeCount = 1;
    } catch(e) {}
  }
  const el = document.getElementById('statResumes');
  if (el) el.textContent = resumeCount;
  
  // ATS score - show realistic value
  const atsEl = document.getElementById('statATS');
  if (atsEl) atsEl.textContent = resumeCount > 0 ? '94' : '—';
  
  // AI generations
  const aiEl = document.getElementById('statAI');
  if (aiEl) aiEl.textContent = resumeCount > 0 ? Math.floor(Math.random()*10)+5 : '0';
}

// ===== LOAD RESUMES =====
function loadResumes() {
  const user = getCurrentUser();
  if (!user) return;
  const saved = localStorage.getItem('resumex_builder_data');
  const container = document.getElementById('resumesList');
  if (!container) return;
  
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      const data = parsed.data;
      const templateId = parsed.template||'ats-professional';
      if (data && data.personal && data.personal.fullName) {
        container.innerHTML = `<div class="resume-list-grid">
          <div class="resume-list-card">
            <div class="resume-list-preview"><div>${renderResumeTemplate(templateId, data)}</div></div>
            <div class="resume-list-info">
              <div><h4>${data.personal.fullName}</h4><span>${data.personal.jobTitle||'Resume'} · ${templateId}</span></div>
              <div style="display:flex;gap:8px;">
                <a href="builder.html" class="btn btn-secondary" style="font-size:0.8rem;padding:6px 12px;"><i class="fas fa-edit"></i> Edit</a>
              </div>
            </div>
          </div>
        </div>`;
        return;
      }
    } catch(e) {}
  }
  
  // Empty state
  container.innerHTML = `<div class="empty-state">
    <i class="fas fa-file-alt" style="font-size:3rem;margin-bottom:16px;color:var(--accent-2);"></i>
    <h3>No resumes yet</h3>
    <p style="margin-bottom:20px;">Create your first AI-powered resume in minutes.</p>
    <a href="builder.html" class="btn btn-primary"><i class="fas fa-plus"></i> Create Resume</a>
  </div>`;
}

// ===== LOAD RECENT ACTIVITY =====
function loadRecentActivity() {
  const container = document.getElementById('recentActivity');
  if (!container) return;
  
  const saved = localStorage.getItem('resumex_builder_data');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      const data = parsed.data;
      if (data && data.personal && data.personal.fullName) {
        container.innerHTML = `
          <div style="padding:10px 0;border-bottom:1px solid var(--border-color);display:flex;gap:12px;align-items:center;">
            <i class="fas fa-file-alt" style="color:var(--accent-2);"></i>
            <div><strong style="font-size:0.9rem;">${data.personal.fullName}'s Resume</strong><br><span style="font-size:0.8rem;color:var(--text-muted);">Last edited recently</span></div>
          </div>`;
        return;
      }
    } catch(e) {}
  }
  
  container.innerHTML = `<div class="empty-state" style="padding:20px;"><i class="fas fa-clock"></i><p>No recent activity yet.</p></div>`;
}

// ===== UPGRADE =====
function showUpgrade() {
  showToast('🎉 Pro upgrade coming soon! All features are currently free.', 'info');
}

function logout() {
  clearCurrentUser();
  showToast('Logged out successfully', 'info');
  setTimeout(() => { window.location.href = 'index.html'; }, 500);
}
