/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Default data definition
const DEFAULT_DATA = {
  hero: {
    name: "Dipanjan Roy",
    title: "Data Analyst | ML Engineer | BCA Student",
    tagline: "Bridging the gap between raw statistical data, intelligent machine learning algorithms, and high-performance user interfaces. I engineer end-to-end solutions that turn complex datasets into meaningful, actionable predictions.",
    ctaText: "Explore My Work"
  },
  about: {
    bio: "I am a Bachelor of Computer Applications (BCA) student at Swami Vivekananda University, Kolkata. Fascinating datasets and predictive architectures inspire me to specialize in quantitative data science and machine learning. I enjoy writing high-throughput pipelines in Python, querying complex structures in SQL, training neural networks, and deploying fully automated systems that deliver concrete answers to statistical queries.",
    education: "Bachelor of Computer Applications (BCA)\nSwami Vivekananda University, Kolkata\nExpected Graduation: 2027",
    careerGoal: "My goal is to work as an ML Engineer or Quantitative Analyst, designing robust data systems and statistical classifiers. I aim to merge engineering discipline with mathematical rigor to solve complex, real-world data telemetry and automated decision problems."
  },
  skills: [
    { name: "Python Programming", category: "Core", percentage: 95 },
    { name: "SQL (MySQL & PostgreSQL)", category: "Core", percentage: 90 },
    { name: "Pandas & NumPy", category: "Analysis", percentage: 92 },
    { name: "Matplotlib & Seaborn", category: "Visualization", percentage: 88 },
    { name: "ML Classifiers (KNN, Decisions Trees, Regressions)", category: "Machine Learning", percentage: 86 },
    { name: "OpenCV & MediaPipe", category: "Computer Vision", percentage: 80 },
    { name: "Git & GitHub Version Control", category: "Methodology", percentage: 85 },
    { name: "Responsive Frontend (HTML, CSS, JS)", category: "Design", percentage: 82 }
  ],
  projects: [
    {
      id: "project-1",
      title: "QR Attendance System",
      "description": "An automated scanner workflow that generates high-density QR codes for student IDs, scans incoming video streams via OpenCV, and immediately updates a local SQLite attendance register with live telemetry.",
      "tags": ["Python", "OpenCV", "SQLite", "Tkinter"],
      "github": "https://github.com",
      "live": ""
    },
    {
      id: "project-2",
      title: "OpenCV Skeleton Gesture Tool",
      "description": "A computer vision interface that tracks skeletal coordinates on a 21-point hand grid using MediaPipe, translating physical finger movements into machine events (mouse tracks, keyboard triggers, slideshow slides).",
      "tags": ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
      "github": "https://github.com",
      "live": ""
    },
    {
      id: "project-3",
      title: "Breast Cancer ML Classifier",
      "description": "A medical predictive analysis trained on the standard Wisconsin malignancy dataset. Compares KNN, Random Forests, and Logistic Regression with principal components (PCA), achieving a peak classification accuracy of 97.4%.",
      "tags": ["Scikit-Learn", "Numpy", "Pandas", "Matplotlib"],
      "github": "https://github.com",
      "live": ""
    },
    {
      id: "project-4",
      title: "PWA Location Breadcrumb Tracker",
      "description": "A specialized progressive web application capturing background geographic signals. Offers interactive Leaflet mapping, cache persistence, and delta calculations for offline walking and hiking streams.",
      "tags": ["HTML5 Canvas", "Service Workers", "Leaflet Maps", "IndexedDB"],
      "github": "https://github.com",
      "live": ""
    },
    {
      id: "project-5",
      "title": "Jarvis Conversational Companion",
      "description": "An on-device voice service interpreting dynamic spoken commands. Performs scheduled google lookups, web scraping, automation scripts, and plays speech-synthesized weather/calendar breakdowns.",
      "tags": ["Python", "SpeechRecognition", "gTTS", "BeautifulSoup"],
      "github": "https://github.com",
      "live": ""
    },
    {
      "id": "project-6",
      "title": "Ananya Sarees E-Commerce Store",
      "description": "A lightweight digital storefront built for Kolkata's active sarees market. Features multi-category tag filtering, immediate browser order cart calculating, responsive checkout forms and instant Formspree client dispatch.",
      "tags": ["HTML5", "Tailwind CSS", "Vanilla JavaScript", "Formspree"],
      "github": "https://github.com",
      "live": ""
    }
  ]
};

// Safe localStorage wrapper to prevent crash in sandboxed or cross-origin iframes
const safeLocalStorage = {
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("Storage security exception; falling back to memory:", e);
      return this._mem[key] || null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("Storage security exception; falling back to memory:", e);
      this._mem[key] = String(value);
    }
  },
  _mem: {}
};

// Global Data State
let portfolioData = DEFAULT_DATA;

// Load Data from Local Storage
function initializeData() {
  const localRaw = safeLocalStorage.getItem('portfolio_data');
  if (localRaw) {
    try {
      portfolioData = JSON.parse(localRaw);
    } catch (e) {
      console.error("Failed to parse localStorage portfolio_data, resetting to compile defaults.", e);
      portfolioData = DEFAULT_DATA;
    }
  } else {
    // Write defaults
    safeLocalStorage.setItem('portfolio_data', JSON.stringify(DEFAULT_DATA));
    portfolioData = DEFAULT_DATA;
  }
}

// Render dynamic elements to DOM
function renderPortfolio() {
  // 1. Hero
  const heroName = document.getElementById('hero-name');
  const heroTitle = document.getElementById('hero-title');
  const heroTagline = document.getElementById('hero-tagline');
  const heroCta = document.getElementById('hero-cta');

  if (heroName) heroName.innerText = portfolioData.hero.name;
  if (heroTitle) heroTitle.innerText = portfolioData.hero.title;
  if (heroTagline) heroTagline.innerText = portfolioData.hero.tagline;
  if (heroCta) heroCta.innerText = portfolioData.hero.ctaText;

  // 2. About
  const aboutBio = document.getElementById('about-bio');
  const aboutEducation = document.getElementById('about-education');
  const aboutGoal = document.getElementById('about-goal');

  if (aboutBio) aboutBio.innerText = portfolioData.about.bio;
  if (aboutEducation) {
    // Preserve newlines
    aboutEducation.innerHTML = portfolioData.about.education.replace(/\n/g, '<br>');
  }
  if (aboutGoal) aboutGoal.innerText = portfolioData.about.careerGoal;

  // 3. Skills
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = '';
    portfolioData.skills.forEach(skill => {
      const skillCard = document.createElement('div');
      skillCard.className = 'glass-panel p-5 rounded-2xl border border-cyan-950/40 relative overflow-hidden group';
      
      const width = skill.percentage || 80;
      
      skillCard.innerHTML = `
        <div class="flex justify-between items-center mb-3">
          <span class="font-medium text-white group-hover:text-cyan-300 transition-colors uppercase tracking-wider text-sm font-mono">${skill.name}</span>
          <span class="text-xs text-cyan-400 font-mono font-semibold">${width}%</span>
        </div>
        <div class="w-full bg-slate-900/80 rounded-full h-1.5 overflow-hidden border border-white/5 relative">
          <div class="bg-gradient-to-r from-cyan-400 to-sky-500 h-full rounded-full transition-all duration-1000 ease-out custom-prog-bar" 
               style="width: 0%" data-width="${width}%"></div>
        </div>
        <div class="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-cyan-500/5 group-hover:bg-cyan-500/10 transition-all"></div>
      `;
      skillsGrid.appendChild(skillCard);
    });
  }

  // 4. Projects
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    projectsGrid.innerHTML = '';
    portfolioData.projects.forEach(project => {
      const projectCard = document.createElement('div');
      projectCard.className = 'glass-panel p-6 rounded-3xl border border-cyan-500/10 hover:border-cyan-400/40 group flex flex-col justify-between h-full reveal';
      
      const techTags = project.tags.map(tag => 
        `<span class="px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/15 border border-cyan-500/10 rounded-full font-bold">${tag}</span>`
      ).join(' ');

      const linkButtons = `
        <div class="flex items-center gap-4 mt-6">
          ${project.github ? `
            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 text-xs font-mono font-semibold text-slate-300 hover:text-white uppercase tracking-wider transition-colors">
              <svg class="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
              Repository
            </a>
          ` : ''}

          ${project.live ? `
            <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 uppercase tracking-wider transition-colors ml-auto">
              Live Demo
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"></path>
              </svg>
            </a>
          ` : ''}
        </div>
      `;

      projectCard.innerHTML = `
        <div>
          <div class="flex items-start justify-between mb-4">
            <h3 class="text-xl font-bold font-sans text-white group-hover:text-cyan-300 transition-colors uppercase tracking-wide">${project.title}</h3>
            <div class="p-1 px-2 text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500 border border-slate-800 rounded bg-slate-950/20">
              Project
            </div>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed font-sans mb-5 card-desc">${project.description}</p>
          <div class="flex flex-wrap gap-2 mt-auto">
            ${techTags}
          </div>
        </div>
        ${linkButtons}
      `;
      projectsGrid.appendChild(projectCard);
    });
  }
}

// Particle Background canvas system
function setupParticleBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let w = window.innerWidth;
  let h = window.innerHeight;

  const mouse = {
    x: null,
    y: null,
    radius: 120
  };

  canvas.width = w;
  canvas.height = h;

  window.addEventListener('resize', () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    createParticles();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.6 ? 'rgba(0, 210, 255, 0.25)' : 'rgba(14, 165, 233, 0.2)';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Wrap around boundaries
      if (this.x < 0) this.x = w;
      if (this.x > w) this.x = 0;
      if (this.y < 0) this.y = h;
      if (this.y > h) this.y = 0;

      // Intractable repulsion
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.5;
          this.y += Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor(w / 12), 120);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    
    // Smooth grid connections
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
         const dx = particles[i].x - particles[j].x;
         const dy = particles[i].y - particles[j].y;
         const dist = Math.hypot(dx, dy);

         if (dist < 100) {
           ctx.beginPath();
           ctx.moveTo(particles[i].x, particles[i].y);
           ctx.lineTo(particles[j].x, particles[j].y);
           const alpha = (100 - dist) / 100 * 0.12;
           ctx.strokeStyle = `rgba(0, 210, 255, ${alpha})`;
           ctx.lineWidth = 0.8;
           ctx.stroke();
         }
      }
    }

    requestAnimationFrame(animate);
  }

  createParticles();
  animate();
}

// Typing Effect for Header
function setupTypingEffect() {
  const element = document.getElementById('typist');
  if (!element) return;

  const phraseList = [
    "Data Analyst",
    "ML Engineer",
    "BCA Undergrad",
    "Quantitative Tinkerer"
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let delay = 150;

  function tick() {
    const currentText = phraseList[phraseIdx];
    
    if (deleting) {
      element.innerText = currentText.substring(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      element.innerText = currentText.substring(0, charIdx + 1);
      charIdx++;
      delay = 120;
    }

    // Switch conditions
    if (!deleting && charIdx === currentText.length) {
      deleting = true;
      delay = 2000; // Pause at full phrase
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phraseList.length;
      delay = 400; // brief pause before next word
    }

    setTimeout(tick, delay);
  }

  tick();
}

// Intersection Observer for scroll animations
function setupScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries, self) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger specific progress bar triggers
        const bars = entry.target.querySelectorAll('.custom-prog-bar');
        bars.forEach(bar => {
          const widthVal = bar.getAttribute('data-width');
          bar.style.width = widthVal;
        });

        // Unobserve to keep state static once viewed
        self.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -50px 0px"
  });

  reveals.forEach(el => observer.observe(el));
}

// Interactive Capabilities & Cores handler
function setupInteractiveCapabilities() {
  const tabPredictor = document.getElementById('tab-btn-predictor');
  const tabHyper = document.getElementById('tab-btn-hyper');
  const tabLandmarks = document.getElementById('tab-btn-landmarks');

  const panelPredictor = document.getElementById('panel-predictor');
  const panelHyper = document.getElementById('panel-hyper');
  const panelLandmarks = document.getElementById('panel-landmarks');

  if (!tabPredictor || !panelPredictor) return;

  // Tab switching execution
  function switchTab(activeBtn, targetPanel, activeColorClass) {
    // Hide all panels
    panelPredictor.classList.add('hidden');
    panelHyper.classList.add('hidden');
    panelLandmarks.classList.add('hidden');

    // Remove active style from all tab buttons
    [tabPredictor, tabHyper, tabLandmarks].forEach(btn => {
      btn.className = "px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-all cursor-pointer";
    });

    // Show active panel
    targetPanel.classList.remove('hidden');

    // Apply active styles to selected tab
    activeBtn.className = `px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${activeColorClass} active-tab-pill`;
  }

  tabPredictor.addEventListener('click', () => switchTab(tabPredictor, panelPredictor, 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-950/20'));
  tabHyper.addEventListener('click', () => switchTab(tabHyper, panelHyper, 'bg-violet-500 text-white shadow-md shadow-violet-950/20'));
  tabLandmarks.addEventListener('click', () => switchTab(tabLandmarks, panelLandmarks, 'bg-emerald-400 text-slate-950 shadow-md shadow-emerald-950/20'));

  // ================= TAB 1: LIVE PREDICTOR =================
  const predSlider = document.getElementById('pred-slider');
  const predSliderVal = document.getElementById('pred-slider-val');
  const btnRunPred = document.getElementById('btn-run-prediction');
  const predPipeline = document.getElementById('pred-pipeline');
  const predDialCircle = document.getElementById('prediction-dial-circle');
  const predConfidenceMain = document.getElementById('prediction-confidence-main');
  const predOutcomeText = document.getElementById('prediction-outcome-text');
  const interactivePredList = document.getElementById('interactive-pred-list');
  const inferenceTimeLabel = document.getElementById('inference-time-label');

  if (predSlider) {
    predSlider.addEventListener('input', (e) => {
      const val = (parseFloat(e.target.value) / 100).toFixed(2);
      predSliderVal.innerText = val;
    });
  }

  if (btnRunPred) {
    btnRunPred.addEventListener('click', () => {
      btnRunPred.disabled = true;
      btnRunPred.innerText = "⚡ CALIBRATING PIPELINE...";
      inferenceTimeLabel.innerText = "SIMULATING...";
      
      predOutcomeText.innerText = "COMPUTING WEIGHT VARIANCE...";
      
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        const tempConf = Math.floor(75 + Math.random() * 24);
        predConfidenceMain.innerText = tempConf + "%";
        
        // update circle offset
        const circ = 251.2;
        const offset = circ * (1 - tempConf / 100);
        predDialCircle.setAttribute('stroke-dashoffset', offset);
        
        if (progress >= 100) {
          clearInterval(interval);
          btnRunPred.disabled = false;
          btnRunPred.innerText = "⚡ Execute Inference Pipeline";
          
          // Generate final values
          const finalConf = parseFloat(90 + Math.random() * 9.8).toFixed(1);
          predConfidenceMain.innerText = finalConf + "%";
          const offsetFinal = 251.2 * (1 - finalConf / 100);
          predDialCircle.setAttribute('stroke-dashoffset', offsetFinal);
          
          const selVal = predPipeline.value;
          let outcome = "";
          let resultClass = "";
          
          const checkboxRadius = document.getElementById('toggle-feat-radius').checked;
          const checkboxFractal = document.getElementById('toggle-feat-fractal').checked;
          const checkboxNorm = document.getElementById('toggle-feat-outliers').checked;

          if (selVal === "cancer") {
            if (checkboxNorm && parseFloat(predSlider.value) < 40) {
              outcome = "NORMAL CELLULAR MASS";
              resultClass = "text-emerald-400 font-bold";
            } else {
              outcome = "MALIGNANT SUSPECT (CLASS I)";
              resultClass = "text-rose-400 font-bold";
            }
          } else if (selVal === "anomaly") {
            if (checkboxFractal && parseFloat(predSlider.value) > 70) {
              outcome = "CRITICAL MECHANICAL WEAR OUT";
              resultClass = "text-amber-400 font-bold";
            } else {
              outcome = "STABLE SENSOR COOPERATION DETECTED";
              resultClass = "text-cyan-400 font-bold";
            }
          } else {
            outcome = "SKELETAL DISPLACEMENT NORMAL";
            resultClass = "text-purple-300 font-bold";
          }
          
          predOutcomeText.className = `text-sm font-sans font-black uppercase tracking-wide mt-0.5 ${resultClass}`;
          predOutcomeText.innerText = outcome;
          
          const infTime = Math.floor(8 + Math.random() * 12);
          inferenceTimeLabel.innerText = `t_sim: ${infTime}ms`;
          
          // Append to log list
          const d = new Date();
          const timestamp = d.toTimeString().split(' ')[0];
          
          const item = document.createElement('div');
          item.className = 'flex items-center justify-between border-b border-white/5 pb-1';
          item.innerHTML = `<span class="text-cyan-450 font-bold">[${timestamp}]</span> <span>Inference executed. Intensity: ${(parseFloat(predSlider.value)/100).toFixed(2)}</span> <span class="${resultClass}">${outcome} (${finalConf}%)</span>`;
          interactivePredList.insertBefore(item, interactivePredList.firstChild);
        }
      }, 80);
    });
  }

  // ================= TAB 2: HYPERPARAMETER TUNING =================
  const btnRunTraining = document.getElementById('btn-run-training');
  const hyperValLoss = document.getElementById('hyper-val-loss');
  const hyperValAcc = document.getElementById('hyper-val-acc');
  const hyperCurrentEpoch = document.getElementById('hyper-current-epoch');
  const hyperEpochsSlider = document.getElementById('hyper-epochs');
  const hyperEpochsVal = document.getElementById('hyper-epochs-val');
  
  if (hyperEpochsSlider) {
    hyperEpochsSlider.addEventListener('input', (e) => {
      hyperEpochsVal.innerText = `${e.target.value} Epochs`;
    });
  }

  // LR selection setup
  const lrChips = document.querySelectorAll('.hyper-lr-chip');
  let selectedLR = '0.01';
  lrChips.forEach(chip => {
    chip.addEventListener('click', () => {
      lrChips.forEach(c => {
        c.className = "hyper-lr-chip p-2.5 rounded-xl border border-violet-500/20 bg-slate-950/85 hover:border-violet-500 text-[10px] font-mono text-slate-300 transition-all cursor-pointer text-center";
      });
      chip.className = "hyper-lr-chip p-2.5 rounded-xl border border-violet-500/20 bg-violet-900/40 text-violet-300 font-bold text-[10px] font-mono transition-all cursor-pointer text-center active-chip";
      selectedLR = chip.getAttribute('data-lr');
    });
  });

  // Optimizer algorithm selector
  const optimCards = document.querySelectorAll('.hyper-optim-card');
  let selectedOptim = 'adam';
  optimCards.forEach(card => {
    card.addEventListener('click', () => {
      optimCards.forEach(c => {
        c.className = "hyper-optim-card p-3 rounded-xl bg-slate-950/20 border border-white/5 flex items-center justify-between cursor-pointer hover:border-violet-500/30 font-mono transition-all pr-4";
        const indicator = c.querySelector('span.rounded-full');
        if (indicator) indicator.className = "w-2 h-2 rounded-full bg-slate-500";
        const nameText = c.querySelector('span:nth-child(2)');
        if (nameText) nameText.className = "text-xs text-slate-450";
      });
      card.className = "hyper-optim-card p-3 rounded-xl bg-slate-950/60 border border-violet-500/30 flex items-center justify-between cursor-pointer hover:border-violet-500/60 font-mono transition-all pr-4 active-optim-card";
      const indicator = card.querySelector('span.rounded-full');
      if (indicator) indicator.className = "w-2 h-2 rounded-full bg-violet-400";
      const nameText = card.querySelector('span:nth-child(2)');
      if (nameText) nameText.className = "text-xs text-white";
      selectedOptim = card.getAttribute('data-optim');
    });
  });

  if (btnRunTraining) {
    btnRunTraining.addEventListener('click', () => {
      btnRunTraining.disabled = true;
      btnRunTraining.innerText = "⚡ COMPUTING WEIGHT TENSORS...";
      
      const targetEpochs = parseInt(hyperEpochsSlider.value);
      let epoch = 0;
      let curLoss = 0.85;
      let curAcc = 65.4;
      
      const hyperLossCurveSvg = document.getElementById('hyper-loss-curve-svg');
      const hyperAccCurveSvg = document.getElementById('hyper-acc-curve-svg');

      const interval = setInterval(() => {
        const step = Math.ceil(targetEpochs / 30);
        epoch += step;
        if (epoch > targetEpochs) epoch = targetEpochs;

        // Loss decreases, accuracy increases
        const ratio = epoch / targetEpochs;
        curLoss = Math.max(0.01 + (0.84 * (1 - ratio) * (1 - ratio) * 0.95), 0.005 + Math.random() * 0.015);
        curAcc = Math.min(65.4 + (33.8 * ratio) + (Math.random() * 0.8), 99.8);

        hyperValLoss.innerText = curLoss.toFixed(4);
        hyperValAcc.innerText = curAcc.toFixed(2) + "%";
        hyperCurrentEpoch.innerText = `Epoch: ${epoch} / ${targetEpochs}`;

        // Morphs curves in real time
        if (hyperLossCurveSvg && hyperAccCurveSvg) {
          const lY1 = 65 - (ratio * 40);
          const lY2 = 40 - (ratio * 30);
          const lY3 = 10 - (ratio * 4);
          hyperLossCurveSvg.setAttribute('d', `M0 65 C 50 ${lY1}, 100 ${lY2}, 200 15, 300 ${lY3}`);
          
          const aY1 = 60 - (ratio * 35);
          const aY2 = 30 - (ratio * 20);
          const aY3 = 8 - (ratio * 4);
          hyperAccCurveSvg.setAttribute('d', `M0 70 C 50 ${aY1}, 100 ${aY2}, 200 15, 300 ${aY3}`);
        }

        if (epoch >= targetEpochs) {
          clearInterval(interval);
          btnRunTraining.disabled = false;
          btnRunTraining.innerText = "⚡ Execute Model Calibration Sweep";
          hyperCurrentEpoch.innerText = "Epoch: Sweep Finished [STABLE]";
        }
      }, 60);
    });
  }

  // ================= TAB 3: LANDMARK TRACKER =================
  const cvTopoCards = document.querySelectorAll('.cv-topo-card');
  const cvGridLabel = document.getElementById('cv-grid-label');
  const cvFpsVal = document.getElementById('cv-fps-val');
  const cvVectorCanvas = document.getElementById('cv-vector-canvas');
  const cvPathPrimary = document.getElementById('cv-path-primary');
  const cvPathSecondary = document.getElementById('cv-path-secondary');
  const cvMainAngleVal = document.getElementById('cv-main-angle-val');
  const cvFlexionLabel = document.getElementById('cv-flexion-label');
  const cvAbductionLabel = document.getElementById('cv-abduction-label');
  const cvProgressFlexion = document.getElementById('cv-progress-flexion');
  const cvProgressAbduction = document.getElementById('cv-progress-abduction');
  const btnRecalibrate = document.getElementById('btn-recalibrate-cv');
  const cvTelemetryFeed = document.getElementById('cv-telemetry-feed');

  // SVG Presets for different topologies
  const TOPO_DATA = {
    hand: {
      label: "MONITOR_STREAM: HAND_SKELETON_01",
      angle: "142.5°",
      flexion: "0.82 rad",
      abduction: "0.34 rad",
      flexionPct: "82%",
      abductionPct: "34%",
      color: "#10b981",
      pathPrimary: "M50 45 L35 30 L40 20 L50 15 L60 20 L65 30 Z",
      pathSecondary: "M35 30 L25 15 L22 10 M40 20 L30 8 L27 4 M48 15 L43 2 L40 0 M58 20 L58 4 L58 0 M65 30 L75 20 M80 18",
      joints: [
        { cx: 50, cy: 45, r: 1.2, fill: "#10b981" },
        { cx: 35, cy: 30, r: 0.8, fill: "#10b981" },
        { cx: 40, cy: 20, r: 0.8, fill: "#10b981" },
        { cx: 50, cy: 15, r: 0.8, fill: "#10b981" },
        { cx: 60, cy: 20, r: 0.8, fill: "#10b981" },
        { cx: 65, cy: 30, r: 0.8, fill: "#10b981" },
        { cx: 22, cy: 10, r: 0.8, fill: "#00d2ff" },
        { cx: 27, cy: 4, r: 0.8, fill: "#00d2ff" },
        { cx: 40, cy: 0, r: 0.8, fill: "#00d2ff" },
        { cx: 58, cy: 0, r: 0.8, fill: "#00d2ff" },
        { cx: 80, cy: 18, r: 0.8, fill: "#00d2ff" }
      ],
      feed: [
        "Node 00: (X:0.501, Y:0.892, Z:-0.010)",
        "Node 04: (X:0.354, Y:0.602, Z:-0.052)",
        "Node 08: (X:0.221, Y:0.410, Z:-0.083)",
        "Node 12: (X:0.180, Y:0.312, Z:-0.101)",
        "Node 16: (X:0.414, Y:0.380, Z:-0.092)",
        "Node 20: (X:0.590, Y:0.414, Z:-0.075)"
      ]
    },
    face: {
      label: "MONITOR_STREAM: FACIAL_MESH_3D",
      angle: "83.1°",
      flexion: "1.12 rad",
      abduction: "0.19 rad",
      flexionPct: "95%",
      abductionPct: "19%",
      color: "#8b5cf6",
      pathPrimary: "M50 5 L30 18 L30 32 L50 45 L70 32 L70 18 Z",
      pathSecondary: "M50 5 L50 25 M30 18 L50 25 L70 18 M30 32 L50 35 L70 32 M40 22 L44 22 M60 22 L56 22 M50 28 L50 32",
      joints: [
        { cx: 50, cy: 5, r: 1.0, fill: "#8b5cf6" },
        { cx: 50, cy: 25, r: 1.2, fill: "#ec4899" },
        { cx: 30, cy: 18, r: 0.8, fill: "#8b5cf6" },
        { cx: 70, cy: 18, r: 0.8, fill: "#8b5cf6" },
        { cx: 42, cy: 22, r: 0.9, fill: "#00d2ff" },
        { cx: 58, cy: 22, r: 0.9, fill: "#00d2ff" },
        { cx: 50, cy: 31, r: 1.0, fill: "#8b5cf6" },
        { cx: 50, cy: 35, r: 1.1, fill: "#ec4899" },
        { cx: 30, cy: 32, r: 0.8, fill: "#8b5cf6" },
        { cx: 70, cy: 32, r: 0.8, fill: "#8b5cf6" },
        { cx: 50, cy: 45, r: 1.0, fill: "#8b5cf6" }
      ],
      feed: [
        "Index 01: (X:0.485, Y:0.510, Z:-0.183)",
        "Index 04: (X:0.490, Y:0.575, Z:-0.320)",
        "Index 33: (X:0.421, Y:0.461, Z:-0.110)",
        "Index 263: (X:0.564, Y:0.460, Z:-0.111)",
        "Index 61: (X:0.465, Y:0.612, Z:-0.095)",
        "Index 291: (X:0.520, Y:0.614, Z:-0.092)"
      ]
    },
    pose: {
      label: "MONITOR_STREAM: SKELETAL_BODY",
      angle: "115.4°",
      flexion: "0.56 rad",
      abduction: "0.78 rad",
      flexionPct: "56%",
      abductionPct: "78%",
      color: "#06b6d4",
      pathPrimary: "M50 8 L35 15 L65 15 Z M35 15 L32 30 L22 45 M65 15 L68 30 L78 45",
      pathSecondary: "M50 8 C 47 4, 53 4, 50 1 M35 30 L65 30 M35 30 L38 48 M65 30 L62 48",
      joints: [
        { cx: 50, cy: 4, r: 1.6, fill: "#00d2ff" },
        { cx: 35, cy: 15, r: 1.2, fill: "#06b6d4" },
        { cx: 65, cy: 15, r: 1.2, fill: "#06b6d4" },
        { cx: 32, cy: 30, r: 1.0, fill: "#a78bfa" },
        { cx: 68, cy: 30, r: 1.0, fill: "#a78bfa" },
        { cx: 22, cy: 45, r: 0.9, fill: "#06b6d4" },
        { cx: 78, cy: 45, r: 0.9, fill: "#06b6d4" },
        { cx: 38, cy: 48, r: 0.9, fill: "#00d2ff" },
        { cx: 62, cy: 48, r: 0.9, fill: "#00d2ff" },
        { cx: 50, cy: 22, r: 0.6, fill: "#06b6d4" },
        { cx: 50, cy: 15, r: 0.6, fill: "#06b6d4" }
      ],
      feed: [
        "Joint 11: (X:0.380, Y:0.312, Z:0.150) L_Shld",
        "Joint 12: (X:0.621, Y:0.314, Z:0.149) R_Shld",
        "Joint 13: (X:0.340, Y:0.550, Z:0.041) L_Elbw",
        "Joint 14: (X:0.662, Y:0.555, Z:0.038) R_Elbw",
        "Joint 15: (X:0.291, Y:0.772, Z:-0.180) L_Wrst",
        "Joint 16: (X:0.710, Y:0.771, Z:-0.178) R_Wrst"
      ]
    }
  };

  let activeTopo = 'hand';

  function applyTopology(topoKey) {
    const data = TOPO_DATA[topoKey];
    if (!data) return;

    activeTopo = topoKey;

    // Update text content
    cvGridLabel.innerText = data.label;
    cvMainAngleVal.innerText = data.angle;
    cvFlexionLabel.innerText = data.flexion;
    cvAbductionLabel.innerText = data.abduction;

    // Update gauge progress
    cvProgressFlexion.style.width = data.flexionPct;
    cvProgressAbduction.style.width = data.abductionPct;

    // Update raw coordinates
    cvTelemetryFeed.innerHTML = data.feed.map(line => `<p>${line}</p>`).join('');

    // Toggle color classes on monitor elements
    cvVectorCanvas.style.color = data.color;

    // Replace draw paths
    cvPathPrimary.setAttribute('d', data.pathPrimary);
    cvPathSecondary.setAttribute('d', data.pathSecondary);

    // Completely renew SVG joints based on preset data of active mesh
    for (let i = 0; i <= 10; i++) {
      const jointEl = document.getElementById(`joint-${i}`);
      if (jointEl) {
        const jData = data.joints[i];
        if (jData) {
          jointEl.setAttribute('cx', jData.cx);
          jointEl.setAttribute('cy', jData.cy);
          jointEl.setAttribute('r', jData.r);
          jointEl.setAttribute('fill', jData.fill);
          jointEl.style.display = "block";
        } else {
          // Hide unused joints
          jointEl.style.display = "none";
        }
      }
    }
  }

  // Choose design card click listeners
  cvTopoCards.forEach(card => {
    card.addEventListener('click', () => {
      cvTopoCards.forEach(c => {
        c.className = "cv-topo-card p-5 rounded-2xl border border-white/10 bg-slate-950/40 flex flex-col justify-between h-[180px] text-left cursor-pointer transition-all hover:translate-y-[-4px] relative overflow-hidden select-none hover:border-violet-500/40";
        const indicator = c.querySelector('span.rounded-full');
        if (indicator) indicator.className = "w-2.5 h-2.5 rounded-full bg-slate-700";
        const textGlow = c.querySelector('h4');
        if (textGlow) textGlow.className = "text-sm font-sans font-black text-slate-300 uppercase";
        const stateText = c.querySelector('div.border-t span:last-child');
        if (stateText) {
          stateText.innerText = "STANDBY";
          stateText.className = "";
        }
      });

      const selected = card.getAttribute('data-topo');
      const data = TOPO_DATA[selected];
      
      card.className = `cv-topo-card p-5 rounded-2xl border-2 bg-slate-900/60 flex flex-col justify-between h-[180px] text-left cursor-pointer transition-all hover:translate-y-[-4px] relative overflow-hidden select-none active-topo-card`;
      card.style.borderColor = data.color;
      
      const indicator = card.querySelector('span.rounded-full');
      if (indicator) {
        indicator.className = "w-2.5 h-2.5 rounded-full";
        indicator.style.backgroundColor = data.color;
      }
      const textGlow = card.querySelector('h4');
      if (textGlow) textGlow.className = "text-sm font-sans font-black text-white uppercase";
      const stateText = card.querySelector('div.border-t span:last-child');
      if (stateText) {
        stateText.innerText = "ACTIVE GRID";
        stateText.className = "font-bold uppercase tracking-wide";
        stateText.style.color = data.color;
      }

      applyTopology(selected);
    });
  });

  // Re-align calibrate thresholds simulations
  if (btnRecalibrate) {
    btnRecalibrate.addEventListener('click', () => {
      btnRecalibrate.innerText = "RE-ALIGNING COORDS...";
      cvFpsVal.innerText = "FPS: CALIB";
      
      let count = 0;
      const interval = setInterval(() => {
        count++;
        // Add quick jitter to coordinates in feed
        const data = TOPO_DATA[activeTopo];
        const jitterFeed = data.feed.map(line => {
          const parts = line.split(':');
          const nodeName = parts[0];
          const matches = parts[1].match(/([-\d.]+)/g);
          if (matches && matches.length >= 3) {
            const x = (parseFloat(matches[0]) + (Math.random() - 0.5) * 0.05).toFixed(3);
            const y = (parseFloat(matches[1]) + (Math.random() - 0.5) * 0.05).toFixed(3);
            const z = (parseFloat(matches[2]) + (Math.random() - 0.5) * 0.05).toFixed(3);
            const labelNode = parts[1].includes(')') ? parts[1].split(')')[1] || '' : '';
            return `${nodeName}: (X:${x}, Y:${y}, Z:${z})${labelNode}`;
          }
          return line;
        });
        
        cvTelemetryFeed.innerHTML = jitterFeed.map(line => `<p>${line}</p>`).join('');
        
        // Randomize calibration values
        const randomAngle = (parseFloat(data.angle) + (Math.random() - 0.5) * 12).toFixed(1) + "°";
        cvMainAngleVal.innerText = randomAngle;

        if (count >= 10) {
          clearInterval(interval);
          btnRecalibrate.innerText = "↻ RE-ALIGN THRESHOLDS";
          cvFpsVal.innerText = `FPS: ${parseFloat(58 + Math.random() * 2).toFixed(1)}`;
          applyTopology(activeTopo);
        }
      }, 70);
    });
  }

  // Initialize hand topology representation
  applyTopology('hand');
}

// Initializers
document.addEventListener('DOMContentLoaded', () => {
  try {
    initializeData();
  } catch (e) {
    console.error("Failed to initializeData:", e);
  }
  try {
    renderPortfolio();
  } catch (e) {
    console.error("Failed to renderPortfolio:", e);
  }
  try {
    setupParticleBackground();
  } catch (e) {
    console.error("Failed to setupParticleBackground:", e);
  }
  try {
    setupTypingEffect();
  } catch (e) {
    console.error("Failed to setupTypingEffect:", e);
  }
  try {
    setupScrollReveal();
  } catch (e) {
    console.error("Failed to setupScrollReveal:", e);
  }
  try {
    setupInteractiveCapabilities();
  } catch (e) {
    console.error("Failed to setupInteractiveCapabilities:", e);
  }
});
