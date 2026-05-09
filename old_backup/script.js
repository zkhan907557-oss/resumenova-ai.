// ===== ZAID AI PREMIUM UX ENGINE =====

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initLenis();
  initCustomCursor();
  initMagneticButtons();
  initRippleEffect();
  initGSAPAnimations();
  init3DResumeHover();
  initWebGLBackground();
  initAITyping();
  renderCarouselTemplates();
});

// ===== LOADER =====
function initLoader() {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loaderBar');
  const texts = ["Analyzing Job Market Data...", "Training Neural Models...", "Optimizing ATS Algorithms...", "Ready."];
  const textEl = document.getElementById('loaderText');
  
  if(bar) gsap.to(bar, { width: '100%', duration: 2.5, ease: 'power2.inOut' });
  
  if(textEl) {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if(i < texts.length) textEl.innerText = texts[i];
      else clearInterval(interval);
    }, 600);
  }

  setTimeout(() => {
    gsap.to(loader, {
      opacity: 0,
      y: '-100%',
      duration: 1,
      ease: 'power4.inOut',
      onComplete: () => {
        if(loader) loader.style.display = 'none';
        gsap.to('.split-text', { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power4.out', autoAlpha: 1 });
      }
    });
  }, 2500);
}

// ===== SMOOTH SCROLL (LENIS) =====
let lenis;
function initLenis() {
  lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  gsap.registerPlugin(ScrollTrigger);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
}

// ===== CUSTOM CURSOR =====
function initCustomCursor() {
  const cursor = document.getElementById('cursor');
  const glow = document.getElementById('cursor-glow');
  let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    if(glow) { glow.style.left = mouseX + 'px'; glow.style.top = mouseY + 'px'; }
    document.querySelectorAll('.feature-card, .widget').forEach(card => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${mouseX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${mouseY - rect.top}px`);
    });
  });

  gsap.ticker.add(() => {
    cursorX += (mouseX - cursorX) * 0.2; cursorY += (mouseY - cursorY) * 0.2;
    if(cursor) { cursor.style.left = cursorX + 'px'; cursor.style.top = cursorY + 'px'; }
  });

  document.querySelectorAll('a, button, .magnetic, .feature-card, .template-item, .video-glass-frame').forEach(el => {
    el.addEventListener('mouseenter', () => cursor?.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor?.classList.remove('active'));
  });
}

// ===== MAGNETIC BUTTONS =====
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach(magnet => {
    magnet.addEventListener('mousemove', (e) => {
      const rect = magnet.getBoundingClientRect();
      const strength = magnet.dataset.strength || 20;
      const x = (e.clientX - rect.left - rect.width/2) / rect.width * strength;
      const y = (e.clientY - rect.top - rect.height/2) / rect.height * strength;
      gsap.to(magnet, { x: x, y: y, duration: 0.3, ease: 'power2.out' });
    });
    magnet.addEventListener('mouseleave', () => { gsap.to(magnet, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' }); });
  });
}

// ===== RIPPLE EFFECT =====
function initRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ===== GSAP SCROLL ANIMATIONS =====
function initGSAPAnimations() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if(nav) window.scrollY > 50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
  });

  document.querySelectorAll('.fade-up').forEach(el => {
    gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' } });
  });

  // Parallax floating widgets
  gsap.to('.ui-ats', { y: -50, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }});
  gsap.to('.ui-ai', { y: 50, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }});
}

// ===== 3D RESUME HERO INTERACTION =====
function init3DResumeHover() {
  const wrapper = document.getElementById('resume3D');
  const card = document.querySelector('.resume-glass-card');
  if(!wrapper || !card) return;

  document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    gsap.to(card, { rotationY: -xAxis, rotationX: yAxis, duration: 0.5, ease: 'power2.out' });
  });
  wrapper.addEventListener('mouseenter', () => gsap.to(card, { scale: 1.05, duration: 0.3 }));
  wrapper.addEventListener('mouseleave', () => gsap.to(card, { scale: 1, duration: 0.5 }));
}

// ===== AI TYPING SIMULATION =====
function initAITyping() {
  const el = document.getElementById('ai-typewriter');
  if(!el) return;
  const strings = [
    "Optimizing your experience...",
    "Scanning FAANG job requirements...",
    "Generating ATS-friendly layout...",
    "Writing high-impact bullet points..."
  ];
  let stringIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const currentString = strings[stringIdx];
    el.innerText = isDeleting ? currentString.substring(0, charIdx--) : currentString.substring(0, charIdx++);
    
    let typeSpeed = isDeleting ? 30 : 50;
    if(!isDeleting && charIdx === currentString.length) { isDeleting = true; typeSpeed = 2000; }
    else if(isDeleting && charIdx === 0) { isDeleting = false; stringIdx = (stringIdx + 1) % strings.length; typeSpeed = 500; }
    
    setTimeout(type, typeSpeed);
  }
  setTimeout(type, 3000);
}

// ===== WEBGL BACKGROUND (THREE.JS) =====
function initWebGLBackground() {
  const canvas = document.getElementById('webgl-canvas');
  if(!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  
  // Neural Network Nodes (optimized count)
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 400;
  const posArray = new Float32Array(particlesCount * 3);
  for(let i = 0; i < particlesCount * 3; i++) posArray[i] = (Math.random() - 0.5) * 15;
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  
  const material = new THREE.PointsMaterial({ size: 0.04, color: 0x00f0ff, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
  const particlesMesh = new THREE.Points(particlesGeometry, material);
  scene.add(particlesMesh);
  camera.position.z = 4;

  let mouseX = 0, mouseY = 0, targetMouseX = 0, targetMouseY = 0;
  document.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth) - 0.5;
    targetMouseY = (e.clientY / window.innerHeight) - 0.5;
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    // Smooth mouse interpolation
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;
    const elapsedTime = clock.getElapsedTime();
    particlesMesh.rotation.y = elapsedTime * 0.04 + mouseX * 0.15;
    particlesMesh.rotation.x = elapsedTime * 0.015 + mouseY * 0.15;
    material.color.setHSL((Math.sin(elapsedTime * 0.15) * 0.1) + 0.6, 1, 0.6);
    renderer.render(scene, camera);
  }
  animate();

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }, 150);
  });
}

// ===== RENDER CAROUSEL TEMPLATES =====
function renderCarouselTemplates() {
  const carousel = document.getElementById('templateCarousel');
  if(!carousel || typeof TEMPLATES === 'undefined') return;

  const displayTemplates = TEMPLATES.slice(0, 6);
  carousel.innerHTML = displayTemplates.map(t => `
    <div class="template-item" onclick="window.location.href='builder.html?template=${t.id}'">
      <div class="template-img-wrap">
        <div style="transform: scale(0.6); transform-origin: top left; width: 166.6%; pointer-events:none;">
          ${typeof renderTemplatePreview === 'function' ? renderTemplatePreview(t) : ''}
        </div>
      </div>
      <div class="template-info">
        <h4>${t.name}</h4>
        <span class="badge" style="padding:4px 10px;background:rgba(138,43,226,0.2);color:#c084fc;border-radius:20px;font-size:0.8rem;">${t.free ? 'FREE' : 'PRO'}</span>
      </div>
    </div>
  `).join('');
}
