// ===== AUTHENTICATION SYSTEM =====
const AUTH_KEY = 'resumex_user';
const USERS_KEY = 'resumex_users';
let isLoginMode = true;

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function getCurrentUser() {
  const u = localStorage.getItem(AUTH_KEY);
  return u ? JSON.parse(u) : null;
}
function setCurrentUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}
function clearCurrentUser() {
  localStorage.removeItem(AUTH_KEY);
}

function openAuthModal(mode) {
  isLoginMode = mode === 'login';
  updateAuthUI();
  document.getElementById('authModal').classList.add('active');
}
function closeAuthModal() {
  document.getElementById('authModal').classList.remove('active');
}
function toggleAuthMode(e) {
  e && e.preventDefault();
  isLoginMode = !isLoginMode;
  updateAuthUI();
}
function updateAuthUI() {
  document.getElementById('authTitle').textContent = isLoginMode ? 'Welcome Back' : 'Create Account';
  document.getElementById('authSubtitle').textContent = isLoginMode ? 'Log in to your ResumeX AI account' : 'Start building your resume today';
  document.getElementById('nameGroup').style.display = isLoginMode ? 'none' : 'block';
  document.getElementById('authSubmitBtn').textContent = isLoginMode ? 'Log In' : 'Create Account';
  document.getElementById('authSwitch').innerHTML = isLoginMode
    ? 'Don\'t have an account? <a href="#" onclick="toggleAuthMode(event)" style="color:var(--accent-2)">Sign up</a>'
    : 'Already have an account? <a href="#" onclick="toggleAuthMode(event)" style="color:var(--accent-2)">Log in</a>';
}

function handleAuth(e) {
  e.preventDefault();
  const email = document.getElementById('authEmail').value.trim();
  const password = document.getElementById('authPassword').value;
  const name = document.getElementById('authName')?.value?.trim() || '';
  const users = getUsers();

  if (isLoginMode) {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) { showToast('Invalid email or password', 'error'); return; }
    setCurrentUser({ id:user.id, name:user.name, email:user.email, plan:user.plan||'free', createdAt:user.createdAt });
    showToast('Welcome back, ' + user.name + '!', 'success');
    closeAuthModal();
    updateNavAuth();
    setTimeout(() => window.location.href = 'dashboard.html', 800);
  } else {
    if (!name) { showToast('Please enter your name', 'error'); return; }
    if (users.find(u => u.email === email)) { showToast('Email already registered', 'error'); return; }
    const newUser = {
      id: 'user_' + Date.now(), name, email, password,
      plan: 'free', createdAt: new Date().toISOString(),
      resumes: [], downloads: 0
    };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser({ id:newUser.id, name:newUser.name, email:newUser.email, plan:'free', createdAt:newUser.createdAt });
    showToast('Account created! Welcome to ResumeX AI', 'success');
    closeAuthModal();
    updateNavAuth();
    setTimeout(() => window.location.href = 'dashboard.html', 800);
  }
}

function socialLogin(provider) {
  const name = provider === 'google' ? 'Google User' : 'GitHub User';
  const email = provider + '.user@example.com';
  const users = getUsers();
  let user = users.find(u => u.email === email);
  if (!user) {
    user = { id:'user_'+Date.now(), name, email, password:'social', plan:'free', createdAt:new Date().toISOString(), resumes:[], downloads:0 };
    users.push(user); saveUsers(users);
  }
  setCurrentUser({ id:user.id, name:user.name, email:user.email, plan:user.plan||'free', createdAt:user.createdAt });
  showToast('Logged in with ' + provider.charAt(0).toUpperCase()+provider.slice(1), 'success');
  closeAuthModal();
  updateNavAuth();
  setTimeout(() => window.location.href = 'dashboard.html', 800);
}

function logout() {
  clearCurrentUser();
  showToast('Logged out successfully', 'info');
  updateNavAuth();
  if (window.location.pathname.includes('dashboard')) window.location.href = 'index.html';
}

function updateNavAuth() {
  const user = getCurrentUser();
  const navAuth = document.getElementById('navAuth');
  const navUser = document.getElementById('navUser');
  if (navAuth && navUser) {
    navAuth.style.display = user ? 'none' : 'flex';
    navUser.style.display = user ? 'flex' : 'none';
  }
}

// ===== TOAST SYSTEM =====
function showToast(msg, type='info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const icons = { success:'fa-check-circle', error:'fa-exclamation-circle', info:'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = '<i class="fas '+icons[type]+'" style="color:'+(type==='success'?'#10b981':type==='error'?'#ef4444':'#6c5ce7')+'"></i>'+msg;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transform='translateX(100%)'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ===== THEME SYSTEM =====
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('resumex_theme', next);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}
function loadTheme() {
  const saved = localStorage.getItem('resumex_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}
