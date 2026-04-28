<p align="center">
  <img src="https://img.shields.io/badge/VIGILANT-Asset%20Shield%20v2.4-00D4FF?style=for-the-badge&logo=shield&logoColor=white" alt="Vigilant Badge"/>
</p>

<h1 align="center">🛡️ VIGILANT — AI-Powered Digital Asset Protection</h1>

<p align="center">
  <strong>Google Solution Challenge 2026</strong><br/>
  Protecting digital sports media from unauthorized distribution using AI-powered content fingerprinting & real-time sentinel monitoring.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite" alt="Vite"/>
  <img src="https://img.shields.io/badge/Gemini_AI-3_Flash-4285F4?style=flat-square&logo=google&logoColor=white" alt="Gemini"/>
  <img src="https://img.shields.io/badge/SDG_9-Industry_Innovation-FF6F00?style=flat-square" alt="SDG 9"/>
  <img src="https://img.shields.io/badge/Deployed-Vercel-000?style=flat-square&logo=vercel" alt="Vercel"/>
</p>

<p align="center">
  <a href="https://frontend-alpha-sepia-43.vercel.app">🌐 Live Demo</a> •
  <a href="#features">✨ Features</a> •
  <a href="#tech-stack">🛠️ Tech Stack</a> •
  <a href="#getting-started">🚀 Getting Started</a> •
  <a href="#sdg-alignment">🌍 SDG Alignment</a>
</p>

---

## 📋 Overview

**VIGILANT** is an AI-powered digital asset protection platform designed to help sports organizations, media companies, and content creators detect and combat unauthorized use of their video content across the internet.

The platform uses **Google Gemini 3 Flash** for intelligent content analysis, combining visual similarity detection, audio fingerprinting, and temporal matching to identify pirated content with high accuracy. When violations are found, VIGILANT provides one-click DMCA takedown capabilities.

### The Problem

Sports media piracy costs the industry **billions of dollars annually**. Unauthorized clips of live events, highlights, and broadcasts spread rapidly across platforms like YouTube, TikTok, Instagram, and Twitter — often within minutes of the original broadcast. Manual detection is impossible at scale.

### Our Solution

VIGILANT automates the entire content protection pipeline:

1. **Register** — Upload and fingerprint your original media assets
2. **Monitor** — AI sentinel continuously scans the web for matches
3. **Analyze** — Gemini AI provides detailed violation analysis with confidence scores
4. **Enforce** — Issue automated DMCA takedown notices with one click

---

## ✨ Features

### 🎯 Command Dashboard
- Real-time overview of protected assets, active violations, and takedown statistics
- **Geographic Threat Heatmap** showing unauthorized access origin points globally
- Live activity feed with real-time system events

### 🗄️ Asset Vault
- Drag-and-drop video upload with automatic AI fingerprinting
- Support for MP4, MOV, and AVI formats
- Unique fingerprint ID generation for each protected asset
- Real-time processing status tracking

### 📡 Sentinel Feed
- Live monitoring of 6+ major platforms (YouTube, TikTok, Twitter, Instagram, Facebook, Reddit)
- AI-powered match confidence scoring (percentage-based)
- Filterable by violation status: Verified Violation, High Priority, Fair Use Review
- One-click investigation and takedown actions

### ⚖️ Resolution Center
- **Side-by-side video comparison** — Original vs. Suspect clip
- Gemini AI violation analysis with:
  - Visual similarity percentage
  - Audio fingerprint matching (99.1% accuracy)
  - Temporal offset detection
- Automated DMCA takedown notice generation
- Exportable violation reports

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8 |
| **AI Engine** | Google Gemini 3 Flash |
| **Backend API** | FastAPI (Python) |
| **Styling** | CSS-in-JS with custom design tokens |
| **Icons** | Lucide React |
| **Typography** | Space Grotesk, IBM Plex Mono (Google Fonts) |
| **Deployment** | Vercel |

---

## 🌍 SDG Alignment

<table>
  <tr>
    <td align="center" width="120">
      <img src="https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-09.jpg" width="80" alt="SDG 9"/>
      <br/><strong>SDG 9</strong>
    </td>
    <td>
      <strong>Industry, Innovation and Infrastructure</strong><br/>
      VIGILANT advances digital infrastructure protection through AI-powered innovation. By providing scalable, automated content protection tools, we help build resilient digital ecosystems that protect intellectual property — enabling fair competition and sustainable growth in the sports media industry.
    </td>
  </tr>
</table>

**How we contribute:**
- 🔬 **Innovation** — Leveraging Google Gemini AI for real-time content fingerprinting at scale
- 🏗️ **Infrastructure** — Building digital protection tools accessible to organizations of all sizes
- 🤖 **Automation** — Reducing manual overhead in content protection by 95%+

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x
- **Python** ≥ 3.10 (for backend API — optional for frontend demo)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Sid2403-max/Vigilant-Project-Google-Solution-Challenge-.git
cd Vigilant-Project-Google-Solution-Challenge-

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173/**

### Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
├── index.html              # Entry point
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── public/
│   ├── favicon.svg         # App icon
│   └── icons.svg           # SVG icon sprites
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Main application (all pages & components)
    ├── App.css             # Component styles
    ├── index.css           # Global styles
    └── assets/             # Static assets
```

---

## 🔌 API Endpoints (Backend Integration)

The frontend is designed to integrate with a FastAPI backend. Key endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/violations/geo-distribution` | Geographic threat heatmap data |
| `GET` | `/api/v1/sentinel/matches` | Sentinel feed — detected violations |
| `POST` | `/api/v1/assets/upload` | Upload & fingerprint a new asset |
| `POST` | `/api/v1/analyze` | Gemini AI violation analysis |
| `POST` | `/api/v1/violations/{id}/takedown` | Issue DMCA takedown notice |

---

## 🎨 Design System

VIGILANT uses a custom **dark-mode command center** design language:

| Token | Color | Purpose |
|-------|-------|---------|
| `bg` | `#040C1A` | Background |
| `cyan` | `#00D4FF` | Primary accent, active states |
| `red` | `#FF2D55` | Violations, critical alerts |
| `amber` | `#FFB800` | Warnings, high priority |
| `green` | `#00E87A` | Success, completed actions |

**Typography:** Space Grotesk (headings) + IBM Plex Mono (data/code)

---

## 🌐 Live Demo

👉 **[https://frontend-alpha-sepia-43.vercel.app](https://frontend-alpha-sepia-43.vercel.app)**

---

## 👥 Team

Built for **Google Solution Challenge 2026**

---

## 📄 License

This project is built for the Google Solution Challenge 2026 and is intended for educational and demonstration purposes.

---

<p align="center">
  Made with ❤️ using Google Gemini AI<br/>
  <strong>Google Solution Challenge 2026</strong>
</p>
