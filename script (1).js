/* ============================================
   NEXUS AI Expert System — Core JavaScript
   AI Inference Engine + UI Interactions
   ============================================ */

'use strict';

// ===== AI RULE BASE =====
const RULES = [
  {
    id: 'R01',
    conditions: ['fever', 'cough', 'cold'],
    conclusion: 'Influenza (Flu)',
    confidence: 92,
    severity: 'medium',
    advice: 'Rest well, stay hydrated with warm fluids. Take fever reducers if needed. Consult a doctor if symptoms worsen or persist beyond 7 days.',
    icon: '🦠',
    color: '#FFD93D'
  },
  {
    id: 'R02',
    conditions: ['headache', 'tiredness'],
    conclusion: 'Stress / Tension Headache',
    confidence: 78,
    severity: 'low',
    advice: 'Take breaks, practice relaxation techniques, ensure 7–8 hours of sleep. Reduce screen time and stay hydrated.',
    icon: '🧠',
    color: '#00FFB2'
  },
  {
    id: 'R03',
    conditions: ['fever', 'headache', 'bodyPain'],
    conclusion: 'Viral Infection',
    confidence: 88,
    severity: 'medium',
    advice: 'Rest and increase fluid intake. Over-the-counter pain relief may help. See a doctor if fever exceeds 103°F (39.4°C).',
    icon: '🔬',
    color: '#FF9F1C'
  },
  {
    id: 'R04',
    conditions: ['chestPain', 'dizziness'],
    conclusion: '⚠️ Consult Doctor Immediately',
    confidence: 97,
    severity: 'critical',
    advice: 'These symptoms may indicate a serious cardiac or neurological condition. SEEK EMERGENCY MEDICAL CARE IMMEDIATELY. Call 108.',
    icon: '🚨',
    color: '#FF6B6B',
    emergency: true
  },
  {
    id: 'R05',
    conditions: ['vomiting', 'fever'],
    conclusion: 'Food Poisoning',
    confidence: 85,
    severity: 'medium',
    advice: 'Avoid solid food for a few hours. Stay hydrated with clear liquids. Seek medical help if vomiting is severe or bloody.',
    icon: '🤢',
    color: '#FFD93D'
  },
  {
    id: 'R06',
    conditions: ['fever', 'soreThroat', 'cough'],
    conclusion: 'Throat Infection / Strep',
    confidence: 83,
    severity: 'medium',
    advice: 'Gargle with warm salt water. Stay hydrated. A throat swab test can confirm strep — antibiotics may be required.',
    icon: '🔴',
    color: '#FF6B6B'
  },
  {
    id: 'R07',
    conditions: ['cough', 'cold', 'soreThroat'],
    conclusion: 'Common Cold',
    confidence: 90,
    severity: 'low',
    advice: 'Rest and stay warm. Drink hot liquids. Symptoms usually resolve within 7–10 days. OTC cold medicine may help.',
    icon: '🥶',
    color: '#00CFFF'
  },
  {
    id: 'R08',
    conditions: ['dizziness', 'vomiting'],
    conclusion: 'Vertigo / Inner Ear Issue',
    confidence: 75,
    severity: 'medium',
    advice: 'Avoid sudden movements. Lie still with eyes closed. If persistent, see an ENT specialist for evaluation.',
    icon: '💫',
    color: '#9B5DE5'
  },
  {
    id: 'R09',
    conditions: ['bodyPain', 'tiredness', 'headache'],
    conclusion: 'Dehydration / Fatigue',
    confidence: 72,
    severity: 'low',
    advice: 'Increase water and electrolyte intake. Rest adequately. Avoid caffeine. Light stretching may help muscle pain.',
    icon: '💧',
    color: '#00CFFF'
  },
  {
    id: 'R10',
    conditions: ['fever', 'cough', 'tiredness', 'bodyPain'],
    conclusion: 'COVID-19 / Respiratory Illness',
    confidence: 86,
    severity: 'medium',
    advice: 'Isolate and get tested. Monitor oxygen levels. Stay hydrated and rest. Seek emergency care if breathing difficulty develops.',
    icon: '🔬',
    color: '#FF6B6B',
    emergency: false
  },
  {
    id: 'R11',
    conditions: ['headache', 'dizziness', 'tiredness'],
    conclusion: 'Migraines or Low Blood Pressure',
    confidence: 70,
    severity: 'low',
    advice: 'Lie down in a dark, quiet room. Stay hydrated. Eat light meals at regular intervals. Consult a neurologist if migraines are recurrent.',
    icon: '🧬',
    color: '#FFD93D'
  },
  {
    id: 'R12',
    conditions: ['chestPain'],
    conclusion: 'Potential Cardiac Warning',
    confidence: 80,
    severity: 'critical',
    advice: 'Chest pain can indicate serious cardiac events. Do NOT ignore. Seek immediate medical evaluation. Avoid physical exertion.',
    icon: '❤️',
    color: '#FF6B6B',
    emergency: true
  }
];

const HEALTH_TIPS = [
  'Drink at least 8 glasses of water daily to stay hydrated.',
  'Get 7–9 hours of quality sleep each night.',
  'Exercise for at least 30 minutes daily to boost immunity.',
  'Eat a balanced diet rich in fruits and vegetables.',
  'Manage stress through meditation or deep breathing exercises.',
  'Avoid smoking and limit alcohol consumption.',
  'Wash hands frequently for at least 20 seconds.',
  'Schedule regular medical check-ups annually.'
];

// ===== STATE =====
let selectedSymptoms = new Set();
let sessionData = { analyses: 0, symptomFreq: {}, diagnosisCount: {} };
let isAnalyzing = false;
let charts = {};
let speechSynthesis = window.speechSynthesis;
let recognition = null;

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
    initAnimations();
  }, 2800);
  document.body.style.overflow = 'hidden';
});

// ===== NEURAL CANVAS =====
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  const ctx = canvas.getContext('2d');
  let nodes = [], animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createNodes() {
    nodes = [];
    const count = Math.min(80, Math.floor(window.innerWidth * window.innerHeight / 15000));
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = !document.body.classList.contains('light');
    const nodeColor = isDark ? 'rgba(0,255,178,' : 'rgba(0,100,80,';
    const lineColor = isDark ? 'rgba(0,207,255,' : 'rgba(0,100,150,';

    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy; n.pulse += 0.02;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      const alpha = 0.3 + Math.sin(n.pulse) * 0.2;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor + alpha + ')';
      ctx.fill();
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.25;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = lineColor + alpha + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    animId = requestAnimationFrame(draw);
  }

  resize(); createNodes(); draw();
  window.addEventListener('resize', () => { resize(); createNodes(); });
}

// ===== DNA HELIX =====
function initDNAHelix() {
  const svg = document.getElementById('dnaSvg');
  if (!svg) return;
  const width = 120, height = 400;
  let html = '';
  const points = 20;
  for (let i = 0; i < points; i++) {
    const t = (i / (points - 1));
    const y = t * height;
    const x1 = 60 + Math.sin(t * Math.PI * 4) * 40;
    const x2 = 60 - Math.sin(t * Math.PI * 4) * 40;
    const opacity = 0.3 + Math.abs(Math.sin(t * Math.PI * 4)) * 0.5;
    if (i > 0) {
      const prevT = ((i-1) / (points - 1));
      const prevY = prevT * height;
      const prevX1 = 60 + Math.sin(prevT * Math.PI * 4) * 40;
      const prevX2 = 60 - Math.sin(prevT * Math.PI * 4) * 40;
      html += `<line x1="${prevX1}" y1="${prevY}" x2="${x1}" y2="${y}" stroke="#00FFB2" stroke-width="1.5" opacity="${opacity * 0.8}"/>`;
      html += `<line x1="${prevX2}" y1="${prevY}" x2="${x2}" y2="${y}" stroke="#00CFFF" stroke-width="1.5" opacity="${opacity * 0.6}"/>`;
    }
    if (i % 3 === 0) {
      html += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="rgba(0,255,178,0.4)" stroke-width="1"/>`;
    }
    html += `<circle cx="${x1}" cy="${y}" r="3" fill="#00FFB2" opacity="${opacity}"/>`;
    html += `<circle cx="${x2}" cy="${y}" r="3" fill="#00CFFF" opacity="${opacity * 0.7}"/>`;
  }
  svg.innerHTML = html;
}

// ===== CUSTOM CURSOR =====
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const ring = document.getElementById('cursorRing');
  const dot = document.getElementById('cursorDot');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });

  document.querySelectorAll('a, button, label, .feat-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });

  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();
}

// ===== NAVBAR =====
function initNavbar() {
  const nav = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    highlightNavLink();
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '';
    spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // Theme toggle
  const saved = localStorage.getItem('nexus-theme');
  if (saved === 'light') document.body.classList.add('light');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem('nexus-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  });
}

function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  links.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}

// ===== TYPING ANIMATION =====
function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;
  const phrases = [
    'Powered by Forward Chaining Inference',
    'Symbolic AI meets Medical Diagnostics',
    'IF-THEN Rules. Real-Time Reasoning.',
    'Intelligent. Accurate. Explainable.'
  ];
  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const phrase = phrases[pi];
    if (deleting) {
      el.textContent = phrase.slice(0, ci--);
      if (ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 500); return; }
      setTimeout(tick, 40);
    } else {
      el.textContent = phrase.slice(0, ci++);
      if (ci > phrase.length) { deleting = true; setTimeout(tick, 2000); return; }
      setTimeout(tick, 70);
    }
  }
  tick();
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let count = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count;
      if (count >= target) clearInterval(interval);
    }, 30);
  });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.querySelector('.stat-num')) animateCounters();
        if (e.target.id === 'analytics') initCharts();
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== SYMPTOM SELECTION =====
function initSymptoms() {
  const cards = document.querySelectorAll('.symptom-card');
  const selCount = document.getElementById('selCount');
  const selFill = document.getElementById('selFill');

  cards.forEach(card => {
    card.addEventListener('change', () => {
      const checkbox = card.querySelector('input');
      if (checkbox.checked) selectedSymptoms.add(checkbox.value);
      else selectedSymptoms.delete(checkbox.value);
      const pct = (selectedSymptoms.size / 10) * 100;
      selCount.textContent = selectedSymptoms.size;
      selFill.style.width = pct + '%';
    });
  });

  document.getElementById('clearBtn').addEventListener('click', () => {
    cards.forEach(c => { c.querySelector('input').checked = false; });
    selectedSymptoms.clear();
    selCount.textContent = 0;
    selFill.style.width = '0%';
    hideAllPanels();
    document.getElementById('emptyState').classList.add('active');
  });
}

// ===== AI INFERENCE ENGINE =====
function runInferenceEngine(symptoms) {
  const working = new Set(symptoms);
  const results = [];
  const chain = [];

  chain.push(`Working Memory initialized: [${[...symptoms].join(', ')}]`);

  RULES.forEach(rule => {
    const match = rule.conditions.filter(c => working.has(c));
    if (match.length >= Math.ceil(rule.conditions.length * 0.67)) {
      const matchRatio = match.length / rule.conditions.length;
      const confidence = Math.round(rule.confidence * matchRatio);
      results.push({ ...rule, confidence, matchedConditions: match });
      chain.push(`Rule ${rule.id} FIRED: [${match.join(' + ')}] → ${rule.conclusion} (${confidence}%)`);
      working.add(rule.conclusion);
    } else if (match.length > 0) {
      chain.push(`Rule ${rule.id} partially matched: [${match.join(', ')}] — threshold not met`);
    }
  });

  if (results.length === 0) {
    chain.push('No rules fired. Symptoms do not match any defined condition pattern.');
    chain.push('Consider consulting a general physician for proper evaluation.');
  } else {
    chain.push(`Forward chaining complete. ${results.length} condition(s) inferred.`);
  }

  return { results: results.sort((a, b) => b.confidence - a.confidence), chain };
}

// ===== DIAGNOSIS PANEL =====
async function runAnalysis() {
  if (isAnalyzing) return;
  if (selectedSymptoms.size === 0) {
    alert('Please select at least one symptom.');
    return;
  }
  isAnalyzing = true;

  // Update session data
  sessionData.analyses++;
  selectedSymptoms.forEach(s => { sessionData.symptomFreq[s] = (sessionData.symptomFreq[s] || 0) + 1; });
  document.getElementById('countAnalyses').textContent = sessionData.analyses;

  hideAllPanels();

  // Show thinking panel
  const thinkingPanel = document.getElementById('thinkingPanel');
  const thinkChain = document.getElementById('thinkChain');
  thinkingPanel.classList.add('active');
  thinkChain.innerHTML = '';

  const { results, chain } = runInferenceEngine([...selectedSymptoms]);

  // Animate chain steps
  for (let i = 0; i < chain.length; i++) {
    await delay(400 + i * 100);
    const step = document.createElement('div');
    step.className = 'think-step';
    step.textContent = `[${String(i + 1).padStart(2, '0')}] ${chain[i]}`;
    thinkChain.appendChild(step);
    thinkChain.scrollTop = thinkChain.scrollHeight;
  }

  await delay(800);
  thinkingPanel.classList.remove('active');

  // Show results
  showResults(results);
  isAnalyzing = false;
}

function showResults(results) {
  const panel = document.getElementById('resultPanel');
  const list = document.getElementById('resultsList');
  const time = document.getElementById('resultTime');
  panel.classList.add('active');
  time.textContent = new Date().toLocaleTimeString();
  list.innerHTML = '';

  if (results.length === 0) {
    list.innerHTML = `<div class="result-item">
      <div class="result-name" style="color:var(--text-dim)">No specific condition matched</div>
      <div class="result-advice">Your symptoms don't match our current rule base. Please consult a healthcare professional for proper diagnosis.</div>
    </div>`;
    return;
  }

  let hasEmergency = false;
  results.forEach((r, idx) => {
    setTimeout(() => {
      if (r.emergency) hasEmergency = true;

      const barColor = r.severity === 'critical' ? '#FF6B6B' : r.severity === 'medium' ? '#FFD93D' : '#00FFB2';
      const item = document.createElement('div');
      item.className = `result-item ${r.severity === 'critical' ? 'critical' : r.severity === 'medium' ? 'warning' : ''}`;
      item.innerHTML = `
        <div class="result-top">
          <div class="result-name">${r.icon} ${r.conclusion}</div>
          <div class="result-confidence">${r.confidence}%</div>
        </div>
        <div class="result-bar"><div class="result-bar-fill" style="background:${barColor}; width:0%"></div></div>
        <div class="result-advice">${r.advice}</div>
        <div class="result-severity">
          <div class="severity-dot severity-${r.severity}"></div>
          <span style="font-size:0.72rem;color:var(--text-muted);font-family:var(--font-mono)">${r.severity.toUpperCase()} PRIORITY</span>
        </div>`;
      list.appendChild(item);
      setTimeout(() => { item.querySelector('.result-bar-fill').style.width = r.confidence + '%'; }, 100);

      // Track diagnosis
      sessionData.diagnosisCount[r.conclusion] = (sessionData.diagnosisCount[r.conclusion] || 0) + 1;
    }, idx * 200);
  });

  if (hasEmergency) {
    setTimeout(showEmergencyModal, results.length * 200 + 500);
  }

  // Update arc
  setTimeout(updateAnalyticsArc, 300);
}

function showEmergencyModal() {
  const modal = document.getElementById('emergencyModal');
  const msg = document.getElementById('emergencyMsg');
  msg.textContent = 'Critical symptoms detected. Chest pain and/or dizziness may indicate a serious cardiac or neurological emergency. Please call emergency services or go to the nearest hospital immediately.';
  modal.classList.add('active');
}

function hideAllPanels() {
  document.querySelectorAll('.thinking-panel, .result-panel, .empty-state').forEach(p => p.classList.remove('active'));
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// ===== VOICE FEATURES =====
function initVoice() {
  const voiceBtn = document.getElementById('voiceBtn');
  const voiceStatus = document.getElementById('voiceStatus');
  const speakBtn = document.getElementById('speakBtn');

  // Speech Recognition
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      voiceBtn.classList.add('listening');
      voiceStatus.textContent = '🎙 Listening...';
    };
    recognition.onend = () => {
      voiceBtn.classList.remove('listening');
      voiceStatus.textContent = '';
    };
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript.toLowerCase();
      voiceStatus.textContent = `Heard: "${transcript}"`;
      processVoiceInput(transcript);
    };
    recognition.onerror = () => { voiceStatus.textContent = 'Voice error. Try again.'; };

    voiceBtn.addEventListener('click', () => {
      if (voiceBtn.classList.contains('listening')) recognition.stop();
      else recognition.start();
    });
  } else {
    voiceBtn.disabled = true;
    voiceStatus.textContent = 'Voice not supported in this browser.';
  }

  // TTS
  speakBtn?.addEventListener('click', speakResults);
}

function processVoiceInput(text) {
  const symMap = {
    'fever': 'fever', 'temperature': 'fever', 'hot': 'fever',
    'cough': 'cough', 'coughing': 'cough',
    'headache': 'headache', 'head pain': 'headache', 'head ache': 'headache',
    'tired': 'tiredness', 'tiredness': 'tiredness', 'fatigue': 'tiredness',
    'cold': 'cold', 'runny nose': 'cold', 'shivering': 'cold',
    'body pain': 'bodyPain', 'body ache': 'bodyPain', 'muscle pain': 'bodyPain',
    'sore throat': 'soreThroat', 'throat pain': 'soreThroat',
    'dizzy': 'dizziness', 'dizziness': 'dizziness',
    'vomit': 'vomiting', 'vomiting': 'vomiting', 'nausea': 'vomiting',
    'chest pain': 'chestPain', 'chest': 'chestPain'
  };

  let matched = [];
  for (const [key, val] of Object.entries(symMap)) {
    if (text.includes(key)) matched.push(val);
  }

  matched = [...new Set(matched)];
  matched.forEach(s => {
    const card = document.querySelector(`[data-symptom="${s}"]`);
    if (card) {
      const input = card.querySelector('input');
      input.checked = true;
      selectedSymptoms.add(s);
    }
  });

  if (matched.length > 0) {
    const count = selectedSymptoms.size;
    document.getElementById('selCount').textContent = count;
    document.getElementById('selFill').style.width = (count / 10 * 100) + '%';
  }
}

function speakResults() {
  if (!speechSynthesis) return;
  speechSynthesis.cancel();
  const panel = document.getElementById('resultPanel');
  const names = [...panel.querySelectorAll('.result-name')].map(n => n.textContent).join(', ');
  const utter = new SpeechSynthesisUtterance(`Analysis complete. Possible conditions detected: ${names}. Please consult a healthcare professional for proper medical diagnosis.`);
  utter.rate = 0.9; utter.pitch = 1;
  speechSynthesis.speak(utter);
}

// ===== CHARTS =====
function initCharts() {
  if (charts.symptom || charts.diag) return;

  // Symptom Chart
  const sCtx = document.getElementById('symptomChart')?.getContext('2d');
  if (sCtx) {
    charts.symptom = new SimpleChart(sCtx, {
      labels: ['Fever', 'Cough', 'Headache', 'Tiredness', 'Cold', 'Body Pain', 'Sore Throat', 'Dizziness'],
      data: [4, 3, 5, 4, 3, 2, 2, 1],
      color: '#00FFB2'
    });
  }

  const dCtx = document.getElementById('diagChart')?.getContext('2d');
  if (dCtx) {
    charts.diag = new DonutChart(dCtx, {
      labels: ['Flu', 'Stress', 'Viral', 'Cold'],
      data: [40, 25, 20, 15],
      colors: ['#00FFB2', '#00CFFF', '#FFD93D', '#FF6B6B']
    });
  }
}

// Simple bar chart
class SimpleChart {
  constructor(ctx, { labels, data, color }) {
    this.ctx = ctx; this.labels = labels; this.data = data; this.color = color;
    this.animated = false;
    this.draw(0);
    setTimeout(() => this.animateDraw(), 100);
  }
  animateDraw() {
    let progress = 0;
    const step = () => {
      progress = Math.min(progress + 0.05, 1);
      this.draw(progress);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  draw(progress) {
    const ctx = this.ctx;
    const W = ctx.canvas.width = ctx.canvas.offsetWidth;
    const H = ctx.canvas.height = ctx.canvas.offsetHeight || 220;
    ctx.clearRect(0, 0, W, H);
    const isDark = !document.body.classList.contains('light');
    const max = Math.max(...this.data);
    const pad = 40;
    const barW = (W - pad * 2) / this.labels.length;

    this.data.forEach((val, i) => {
      const x = pad + i * barW + barW * 0.15;
      const bW = barW * 0.7;
      const bH = ((H - 60) * (val / max)) * progress;
      const y = H - 30 - bH;
      const grad = ctx.createLinearGradient(0, y, 0, H - 30);
      grad.addColorStop(0, this.color);
      grad.addColorStop(1, this.color + '33');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, bW, bH, 4);
      ctx.fill();
      ctx.fillStyle = isDark ? 'rgba(232,237,247,0.4)' : 'rgba(10,15,30,0.5)';
      ctx.font = '9px Space Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(this.labels[i].slice(0, 5), x + bW / 2, H - 8);
    });
  }
}

// Donut chart
class DonutChart {
  constructor(ctx, { labels, data, colors }) {
    this.ctx = ctx; this.labels = labels; this.data = data; this.colors = colors;
    this.animateDraw();
  }
  animateDraw() {
    let progress = 0;
    const step = () => {
      progress = Math.min(progress + 0.04, 1);
      this.draw(progress);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  draw(progress) {
    const ctx = this.ctx;
    const W = ctx.canvas.width = ctx.canvas.offsetWidth;
    const H = ctx.canvas.height = ctx.canvas.offsetHeight || 220;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2 - 10, r = Math.min(W, H) * 0.3, inner = r * 0.6;
    const total = this.data.reduce((a, b) => a + b, 0);
    let start = -Math.PI / 2;
    this.data.forEach((val, i) => {
      const sweep = (val / total) * Math.PI * 2 * progress;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + sweep);
      ctx.closePath();
      ctx.fillStyle = this.colors[i];
      ctx.fill();
      start += sweep;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--surface') || '#0d1526';
    ctx.fill();
    // Legend
    this.labels.forEach((label, i) => {
      const ly = H - 30 + (i % 2) * 0 + Math.floor(i / 2) * 0;
    });
  }
}

function updateAnalyticsArc() {
  const arc = document.getElementById('arc1');
  if (!arc) return;
  const pct = Math.min(sessionData.analyses / 10, 1);
  arc.style.strokeDashoffset = 201 * (1 - pct);
}

// ===== RULE BASE DISPLAY =====
function initRuleBase() {
  const list = document.getElementById('rulesList');
  if (!list) return;
  RULES.forEach(rule => {
    const item = document.createElement('div');
    item.className = 'rule-item';
    item.innerHTML = `<span class="rule-if">IF</span> ${rule.conditions.join(' ∧ ')} <span class="rule-arrow">→</span> <span class="rule-then">${rule.conclusion}</span> <span style="color:var(--text-muted);margin-left:4px">[${rule.confidence}%]</span>`;
    list.appendChild(item);
  });
}

// ===== CHAIN STEPS ANIMATION =====
function initChainAnimation() {
  const steps = document.querySelectorAll('.chain-step');
  let current = 0;
  setInterval(() => {
    steps.forEach(s => s.classList.remove('active'));
    steps[current].classList.add('active');
    current = (current + 1) % steps.length;
  }, 1800);
}

// ===== CHATBOT =====
function initChatbot() {
  const fab = document.getElementById('chatFab');
  const panel = document.getElementById('chatPanel');
  const close = document.getElementById('chatClose');
  const input = document.getElementById('chatInput');
  const send = document.getElementById('chatSend');
  const msgs = document.getElementById('chatMessages');

  const BOT_RESPONSES = {
    'hello|hi|hey': "Hello! I'm NEXUS AI Assistant. Tell me your symptoms and I'll help identify possible conditions. Try saying a symptom like 'fever' or 'headache'!",
    'fever': "Fever can indicate many conditions — infections, flu, or viral illness. Do you have any other symptoms like cough or body pain? Select them in the diagnosis panel!",
    'cough': "A cough combined with other symptoms like fever or sore throat can indicate flu or a throat infection. Please check the diagnosis section!",
    'headache': "Headaches can be caused by stress, dehydration, or viral infections. Are you also feeling tired or dizzy? Try our symptom checker!",
    'help': "I can help! Use the **Diagnosis** section to select your symptoms, then click 'Run AI Analysis' to get a detailed diagnosis using our AI inference engine.",
    'how|work': "I use **Forward Chaining** — a form of rule-based AI. I match your symptoms against a database of IF-THEN medical rules and derive the most likely diagnosis.",
    'emergency': "If you're experiencing chest pain, difficulty breathing, or severe dizziness, please call emergency services (108) immediately. Don't wait!",
    'default': "I understand. Please use the Diagnosis section to select your symptoms for a full AI analysis. Type 'help' to learn more about how I work."
  };

  fab.addEventListener('click', () => {
    panel.classList.toggle('open');
    if (panel.classList.contains('open') && msgs.children.length === 0) {
      setTimeout(() => addBotMessage("👋 Welcome to NEXUS! I'm your AI health assistant. How can I help you today?"), 300);
      setTimeout(() => addBotMessage("💡 Tip: Select your symptoms in the Diagnosis section and run AI Analysis for detailed results!"), 900);
    }
  });

  close.addEventListener('click', () => panel.classList.remove('open'));

  send.addEventListener('click', sendChat);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });

  function sendChat() {
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';
    showTyping();
    setTimeout(() => {
      removeTyping();
      const reply = getReply(text.toLowerCase());
      addBotMessage(reply);
    }, 800 + Math.random() * 600);
  }

  function getReply(text) {
    for (const [key, val] of Object.entries(BOT_RESPONSES)) {
      if (key === 'default') continue;
      const patterns = key.split('|');
      if (patterns.some(p => text.includes(p))) return val;
    }
    return BOT_RESPONSES['default'];
  }

  function addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg user'; div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addBotMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg bot'; div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'chat-msg bot'; div.id = 'typingIndicator';
    div.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
    msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
  }

  function removeTyping() {
    document.getElementById('typingIndicator')?.remove();
  }
}

// ===== HEALTH TIPS ROTATION =====
function initHealthTips() {
  // Rotating health tip in footer or banner
  let ti = 0;
  setInterval(() => { ti = (ti + 1) % HEALTH_TIPS.length; }, 5000);
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#00FFB2';
    btn.style.color = '#050810';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.style.color = '';
      form.reset();
    }, 3000);
  });
}

// ===== PDF EXPORT =====
function initExport() {
  document.getElementById('exportBtn')?.addEventListener('click', () => {
    const content = document.getElementById('resultsList')?.innerText || '';
    const win = window.open('', '_blank');
    win.document.write(`
      <html><head><title>NEXUS AI Diagnosis Report</title>
      <style>body{font-family:Arial,sans-serif;padding:40px;color:#111;}h1{color:#007A5E;}pre{background:#f5f5f5;padding:16px;border-radius:8px;white-space:pre-wrap;}.footer{margin-top:40px;color:#999;font-size:12px;border-top:1px solid #eee;padding-top:16px;}</style>
      </head><body>
      <h1>🧬 NEXUS AI Diagnosis Report</h1>
      <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
      <p><strong>Symptoms:</strong> ${[...selectedSymptoms].join(', ')}</p>
      <hr>
      <h2>AI Analysis Results</h2>
      <pre>${content}</pre>
      <div class="footer">Generated by NEXUS AI Expert System — Syntecxhub AI Internship Program<br>⚠️ This is an AI-generated report and does not replace professional medical advice.</div>
      </body></html>`);
    win.document.close();
    setTimeout(() => win.print(), 500);
  });
}

// ===== ANALYZE BUTTON =====
function initAnalyzeButton() {
  document.getElementById('analyzeBtn').addEventListener('click', runAnalysis);
  // Show empty state initially
  document.getElementById('emptyState').classList.add('active');
}

// ===== FEAT CARD DELAYS =====
function initFeatCards() {
  document.querySelectorAll('.feat-card[data-delay]').forEach(card => {
    card.style.transitionDelay = card.dataset.delay + 'ms';
  });
}

// ===== INIT =====
function initAnimations() {
  initNeuralCanvas();
  initDNAHelix();
  initCursor();
  initNavbar();
  initTyping();
  initScrollReveal();
  initSymptoms();
  initVoice();
  initRuleBase();
  initChainAnimation();
  initChatbot();
  initHealthTips();
  initContactForm();
  initExport();
  initAnalyzeButton();
  initFeatCards();

  // Animate hero stats
  setTimeout(animateCounters, 400);

  // Smooth scroll for all anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
