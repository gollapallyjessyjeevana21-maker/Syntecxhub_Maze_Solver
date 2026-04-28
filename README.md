# 🧠 NeuralMind — Rule-Based Expert System

> **Syntecxhub AI Internship Program — Week 1, Project 2**

![NeuralMind Banner](https://img.shields.io/badge/Project-Rule--Based%20Expert%20System-00f0ff?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📌 Project Overview

**NeuralMind** is a fully functional **Rule-Based Expert System** built with forward chaining inference. It simulates how an AI expert reasons through facts to derive logical conclusions — step by step — across multiple real-world domains.

This project satisfies all requirements of **Week 1, Project 2** of the Syntecxhub AI Internship.

---

## ✅ Features Implemented

| Requirement | Status |
|---|---|
| Rule engine with IF-THEN rules and fact base | ✅ Done |
| Accept user facts and infer conclusions | ✅ Done |
| Forward chaining inference | ✅ Done |
| Multi-step rule chaining | ✅ Done |
| Inference step logging (full reasoning trace) | ✅ Done |
| Handle unreachable conclusions | ✅ Done |

---

## 🗂️ Project Structure

```
Syntecxhub_Rule_Based_Expert_System/
│
├── index.html          # Main website (entry point)
├── README.md           # This file
│
├── css/
│   └── style.css       # All styles, animations, layout
│
└── js/
    ├── engine.js       # Forward chaining inference engine + knowledge base
    └── app.js          # UI controller, domain switching, interactions
```

---

## 🧠 How the Inference Engine Works

### Forward Chaining Algorithm

```
1. Start with user-selected FACTS
2. Scan all IF-THEN RULES
3. If all conditions of a rule match current facts → FIRE the rule
4. Add new conclusion as a new FACT
5. Repeat from step 2 until no new facts are derived (fixpoint)
6. Output the highest-confidence CONCLUSION
```

### Example Multi-Step Chain (Medical Domain)

```
User selects: fever, cough, fatigue, body_aches

Step 1: IF fever AND cough → respiratory_infection      [FIRED]
Step 2: IF respiratory_infection AND fatigue → influenza_suspected  [FIRED]
Step 3: IF influenza_suspected AND body_aches → influenza_confirmed [FIRED]

CONCLUSION: 🦠 Likely Influenza — Confidence: 92%
```

---

## 🌐 Domains Supported

### 🏥 Medical Diagnosis
- 12 symptoms as facts
- 10 inference rules
- Detects: Influenza, COVID-19, Common Cold, Gastroenteritis, Cardiac Events

### 🌐 Network Troubleshooting
- 10 network symptoms as facts
- 8 inference rules
- Detects: Router failure, DNS issues, ISP problems, DHCP conflicts

### 🌿 Plant Disease Detection
- 10 plant symptoms as facts
- 8 inference rules
- Detects: Powdery Mildew, Root Rot, Aphid Infestation, Fungal Infection

---

## 💻 Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Animations, Grid, Flexbox, CSS Variables |
| **Vanilla JavaScript** | Inference engine, UI logic |
| **Google Fonts** | Syne, DM Mono, Inter |

**No frameworks. No libraries. Pure HTML, CSS, JS.**

---

## 🚀 How to Run

### Option 1: Open Directly
1. Download/clone this repository
2. Open `index.html` in any modern browser
3. No server required!

### Option 2: Local Server
```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```
Then visit `http://localhost:8000`

---

## 📸 How to Use the Website

1. **Choose a Domain** — Medical, Network, or Plant
2. **Select Facts** — Check all symptoms/conditions that apply
3. **Click "Run Inference"** — Watch the engine reason step by step
4. **Read the Log** — See every rule fired, every fact derived
5. **See the Conclusion** — Final diagnosis with confidence score

---

## 📤 Submission Info

- **Intern:** [Your Name]
- **Program:** Syntecxhub AI Internship
- **Week:** 1
- **Project:** 2 — Rule-Based Expert System
- **GitHub Repo:** `Syntecxhub_Rule_Based_Expert_System`
- **Contact:** info@syntecxhub.com | www.syntecxhub.com

---

## 📄 License

Built for educational purposes as part of the Syntecxhub Internship Program.

---

*Made with ❤️ for Syntecxhub Internship Program · CREATE | THINK | SOLVE*
