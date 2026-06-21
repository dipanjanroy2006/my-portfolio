/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// We replicate DEFAULT_DATA structures here to manage resets natively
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

// Target password hash: SHA-256 of 'admin123'
// Note: Client-side storage of secret hashes is only a barrier of convenience for personal static deployment.
// For true server security, authentication requires a protected backend gateway or provider authentication flow.
const COMPARED_HASH = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"; // Correct SHA-256 of 'admin123'
const COMPARED_HASH_ALT = "240713a85cce7e157e84ab4b60e6e76cf03e83b06e8902d08a54160359f1eb17"; // Original fallback hash

// Safe storage wrappers to prevent crash in sandboxed or cross-origin iframes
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

const safeSessionStorage = {
  getItem(key) {
    try {
      return sessionStorage.getItem(key);
    } catch (e) {
      console.warn("Storage security exception; falling back to memory:", e);
      return this._mem[key] || null;
    }
  },
  setItem(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch (e) {
      console.warn("Storage security exception; falling back to memory:", e);
      this._mem[key] = String(value);
    }
  },
  removeItem(key) {
    try {
      sessionStorage.removeItem(key);
    } catch (e) {
      console.warn("Storage security exception; falling back to memory:", e);
      delete this._mem[key];
    }
  },
  _mem: {}
};

let portfolioData = DEFAULT_DATA;

// SHA-256 Helper
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Authentication handling
const authScreen = document.getElementById('auth-screen');
const adminDashboard = document.getElementById('admin-dashboard');
const authForm = document.getElementById('auth-form');
const authError = document.getElementById('auth-error');

function checkSession() {
  if (safeSessionStorage.getItem('portfolio_authenticated') === 'true') {
    authScreen.classList.add('hidden');
    adminDashboard.classList.remove('hidden');
    loadEditor();
  } else {
    authScreen.classList.remove('hidden');
    adminDashboard.classList.add('hidden');
  }
}

if (authForm) {
  authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const passwordInput = document.getElementById('auth-password');
    const pwd = passwordInput.value;
    const computed = await sha256(pwd);

    if (computed === COMPARED_HASH || computed === COMPARED_HASH_ALT) {
      safeSessionStorage.setItem('portfolio_authenticated', 'true');
      authError.classList.add('hidden');
      authScreen.classList.add('hidden');
      adminDashboard.classList.remove('hidden');
      loadEditor();
    } else {
      authError.classList.remove('hidden');
      authError.innerText = "Error: Passcode rejected. Please verify the credentials.";
      passwordInput.value = '';
    }
  });
}

// Editor Loading State
function loadEditor() {
  const dataRaw = safeLocalStorage.getItem('portfolio_data');
  if (dataRaw) {
    try {
      portfolioData = JSON.parse(dataRaw);
    } catch (e) {
      portfolioData = DEFAULT_DATA;
    }
  } else {
    portfolioData = DEFAULT_DATA;
  }

  // Populate basic texts
  document.getElementById('edit-hero-name').value = portfolioData.hero.name || '';
  document.getElementById('edit-hero-title').value = portfolioData.hero.title || '';
  document.getElementById('edit-hero-tagline').value = portfolioData.hero.tagline || '';
  document.getElementById('edit-hero-cta').value = portfolioData.hero.ctaText || '';

  document.getElementById('edit-about-bio').value = portfolioData.about.bio || '';
  document.getElementById('edit-about-education').value = portfolioData.about.education || '';
  document.getElementById('edit-about-goal').value = portfolioData.about.careerGoal || '';

  renderSkillsEditor();
  renderProjectsEditor();
  updateCodeExporter();
}

// Render dynamic lists inside Admin Panel
function renderSkillsEditor() {
  const listContainer = document.getElementById('skills-edit-list');
  if (!listContainer) return;

  listContainer.innerHTML = '';
  portfolioData.skills.forEach((skill, index) => {
    const row = document.createElement('div');
    row.className = 'p-4 rounded-xl self-start bg-slate-950/40 border border-slate-900/60 flex flex-col md:flex-row gap-4 justify-between items-center';
    row.innerHTML = `
      <div class="flex-1 w-full grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="flex flex-col">
          <label class="text-[10px] uppercase tracking-wider font-mono text-slate-500 mb-1">Skill Label</label>
          <input type="text" value="${skill.name}" oninput="updateSkillField(${index}, 'name', this.value)" 
                 class="p-2 py-1.5 text-sm rounded bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-500">
        </div>
        <div class="flex flex-col">
          <label class="text-[10px] uppercase tracking-wider font-mono text-slate-500 mb-1">Category</label>
          <input type="text" value="${skill.category}" oninput="updateSkillField(${index}, 'category', this.value)" 
                 class="p-2 py-1.5 text-sm rounded bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-500">
        </div>
        <div class="flex flex-col">
          <label class="text-[10px] uppercase tracking-wider font-mono text-slate-500 mb-1">Confidence (${skill.percentage}%)</label>
          <input type="range" min="0" max="100" value="${skill.percentage}" oninput="updateSkillField(${index}, 'percentage', parseInt(this.value)); this.previousElementSibling.innerText='Confidence (' + this.value + '%)'" 
                 class="accent-cyan-400 h-8">
        </div>
      </div>
      <button type="button" onclick="deleteSkill(${index})" class="p-2 text-rose-400 hover:text-rose-300 hover:bg-rose-950/10 rounded transition-colors self-end md:self-center mt-3 md:mt-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
        </svg>
      </button>
    `;
    listContainer.appendChild(row);
  });
}

function renderProjectsEditor() {
  const container = document.getElementById('projects-edit-list');
  if (!container) return;

  container.innerHTML = '';
  portfolioData.projects.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'p-5 rounded-2xl bg-slate-950/40 border border-slate-900/60 flex flex-col gap-4';
    card.innerHTML = `
      <div class="flex justify-between items-center pb-2 border-b border-slate-800/50">
        <span class="text-xs uppercase font-mono tracking-wider font-bold text-cyan-400">Card Entry #${idx + 1} - ${proj.title || 'Untitled'}</span>
        <button type="button" onclick="deleteProject(${idx})" class="p-1 px-3 text-xs bg-rose-950/20 text-rose-400 hover:bg-rose-900/30 border border-rose-500/10 rounded-md flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
          Delete Card
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="text-xs text-slate-400 block mb-1">Project Title</label>
          <input type="text" value="${proj.title}" oninput="updateProjectField(${idx}, 'title', this.value)" 
                 class="w-full p-2 text-sm rounded bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-500">
        </div>
        <div>
          <label class="text-xs text-slate-400 block mb-1">GitHub Repository Link</label>
          <input type="url" value="${proj.github}" oninput="updateProjectField(${idx}, 'github', this.value)" 
                 class="w-full p-2 text-sm rounded bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-500">
        </div>
        <div>
          <label class="text-xs text-slate-400 block mb-1">Live Demo / Showcase URL (Optional)</label>
          <input type="url" value="${proj.live || ''}" oninput="updateProjectField(${idx}, 'live', this.value)" 
                 class="w-full p-2 text-sm rounded bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-500">
        </div>
        <div>
          <label class="text-xs text-slate-400 block mb-1">Technical Stack tags (Comma-separated)</label>
          <input type="text" value="${proj.tags.join(', ')}" onchange="updateProjectField(${idx}, 'tags', this.value.split(',').map(s=>s.trim()).filter(Boolean))" 
                 class="w-full p-2 text-sm rounded bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-500">
        </div>
      </div>
      <div>
        <label class="text-xs text-slate-400 block mb-1">Short Visual Description</label>
        <textarea oninput="updateProjectField(${idx}, 'description', this.value)" rows="3" 
                  class="w-full p-2.5 text-sm rounded bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-500">${proj.description}</textarea>
      </div>
    `;
    container.appendChild(card);
  });
}

// Field Updater Callbacks (Dynamic)
window.updateSkillField = function(index, field, value) {
  portfolioData.skills[index][field] = value;
  updateCodeExporter();
};

window.updateProjectField = function(index, field, value) {
  portfolioData.projects[index][field] = value;
  updateCodeExporter();
};

window.deleteSkill = function(index) {
  portfolioData.skills.splice(index, 1);
  renderSkillsEditor();
  updateCodeExporter();
};

window.deleteProject = function(index) {
  portfolioData.projects.splice(index, 1);
  renderProjectsEditor();
  updateCodeExporter();
};

// Adders
const addSkillBtn = document.getElementById('add-skill-btn');
if (addSkillBtn) {
  addSkillBtn.addEventListener('click', () => {
    portfolioData.skills.push({ name: "New Skill Tag", category: "Core", percentage: 80 });
    renderSkillsEditor();
    updateCodeExporter();
  });
}

const addProjectBtn = document.getElementById('add-project-btn');
if (addProjectBtn) {
  addProjectBtn.addEventListener('click', () => {
    portfolioData.projects.push({
      id: "project-" + Date.now(),
      title: "New ML Project",
      description: "Short model description targeting statistical classifiers and ingestion networks.",
      tags: ["Python", "Pandas", "Scikit-Learn"],
      github: "https://github.com",
      live: ""
    });
    renderProjectsEditor();
    updateCodeExporter();
  });
}

// Global form saves
const adminForm = document.getElementById('admin-form');
const saveNotify = document.getElementById('save-notification');

if (adminForm) {
  adminForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Map basic text outputs back
    portfolioData.hero.name = document.getElementById('edit-hero-name').value;
    portfolioData.hero.title = document.getElementById('edit-hero-title').value;
    portfolioData.hero.tagline = document.getElementById('edit-hero-tagline').value;
    portfolioData.hero.ctaText = document.getElementById('edit-hero-cta').value;

    portfolioData.about.bio = document.getElementById('edit-about-bio').value;
    portfolioData.about.education = document.getElementById('edit-about-education').value;
    portfolioData.about.careerGoal = document.getElementById('edit-about-goal').value;

    // Save to localStorage
    safeLocalStorage.setItem('portfolio_data', JSON.stringify(portfolioData));
    updateCodeExporter();

    // Visual notification
    saveNotify.classList.remove('hidden');
    saveNotify.className = "fixed bottom-5 right-5 p-4 py-3 bg-green-950 border border-green-500/40 text-green-300 rounded-xl shadow-2xl z-50 transition-all font-mono text-xs";
    saveNotify.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
        <span>Local Database synced! Site loaded here will mirror edits dynamically.</span>
      </div>
    `;
    setTimeout(() => {
      saveNotify.classList.add('hidden');
    }, 4500);
  });
}

// Reset Handler
const resetBtn = document.getElementById('reset-btn');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset all modifications to default settings? This cannot be undone.")) {
      safeLocalStorage.setItem('portfolio_data', JSON.stringify(DEFAULT_DATA));
      loadEditor();
      
      saveNotify.classList.remove('hidden');
      saveNotify.className = "fixed bottom-5 right-5 p-4 py-3 bg-cyan-950 border border-cyan-500/40 text-cyan-300 rounded-xl shadow-2xl z-50 transition-all font-mono text-xs";
      saveNotify.innerHTML = `
        <div class="flex items-center gap-2">
          <span>Settings reset successfully! Original attributes restored.</span>
        </div>
      `;
      setTimeout(() => {
        saveNotify.classList.add('hidden');
      }, 4000);
    }
  });
}

// Code Exporter Logic
function updateCodeExporter() {
  const codeBox = document.getElementById('code-exporter-box');
  if (!codeBox) return;

  // Compile the actual full Javascript variable declaration so they can easily swap it
  const formattedObj = JSON.stringify(portfolioData, null, 2);
  const codeBlock = `// REPLACE THIS EXACT BLOCK in /script.js around line 7 to commit your edits permanently!
const DEFAULT_DATA = ${formattedObj};`;

  codeBox.value = codeBlock;
}

// Copy Code Clipboard helper
const copyCodeBtn = document.getElementById('copy-code-btn');
if (copyCodeBtn) {
  copyCodeBtn.addEventListener('click', () => {
    const codeBox = document.getElementById('code-exporter-box');
    if (!codeBox) return;

    codeBox.select();
    navigator.clipboard.writeText(codeBox.value)
      .then(() => {
        const origText = copyCodeBtn.innerText;
        copyCodeBtn.innerText = "Copied to Clipboard!";
        copyCodeBtn.className = "p-2 px-4 text-xs font-mono font-bold bg-green-600 hover:bg-green-500 text-white rounded-md transition-all";
        setTimeout(() => {
          copyCodeBtn.innerText = origText;
          copyCodeBtn.className = "p-2 px-4 text-xs font-mono font-bold bg-cyan-600 hover:bg-cyan-500 text-slate-955 rounded-md transition-all";
        }, 2000);
      })
      .catch(err => {
        console.error("Failed to copy", err);
      });
  });
}

// Log out trigger
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    safeSessionStorage.removeItem('portfolio_authenticated');
    checkSession();
  });
}

// Initialize session check on DOM
document.addEventListener('DOMContentLoaded', () => {
  try {
    checkSession();
  } catch (e) {
    console.error("Failed to check sessions safely:", e);
  }
});
