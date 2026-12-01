# Hithursan Navaretnarasa | Developer Portfolio

AI & Automation Developer | BICT (Hons) Undergraduate, Uva Wellassa University of Sri Lanka

[![React](https://img.shields.io/badge/React-19-black?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-black?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-black?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-black?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/License-MIT-black?style=flat-square)](LICENSE)

---

## Executive Summary

A high-performance, single-page developer portfolio designed and engineered for Hithursan Navaretnarasa. The application demonstrates modern web development practices, deterministic animations, client-side performance optimization, and responsive interface architecture.

The visual design system is built upon a Deep Obsidian backdrop (`#050806`) paired with Neon Green accents (`#00FF88`), frosted glassmorphism, and structured typography utilizing Anton and Space Grotesk typefaces.

---

## System Architecture and Key Modules

### 1. Initialization and Preloader
- Deterministic 0-100% numerical counter using slot-machine digit rendering.
- Text-morphing sequence transitioning from moniker (HTR) to full name (HITHURSAN).
- Complete unmounting from DOM upon lifecycle completion to free memory resources.

### 2. Viewport Navigation (ScrollSpy)
- Floating capsule navigation bar with backdrop blur filters.
- Dynamic layout animations utilizing Framer Motion layoutId for active section indicators.
- Native IntersectionObserver integration for multi-section viewport tracking.

### 3. Hero Presentation Module
- Center-aligned portrait integration with vertical gradient mask falloffs.
- Multi-script typography engine cycling through 9 distinct languages.
- Asynchronous call-to-action triggers with asset download capability.

### 4. Background and Verification Ledger
- Comprehensive biography detailing academic pursuits in BICT (Hons) at Uva Wellassa University of Sri Lanka.
- 16-element production technology matrix spanning Frontend, Backend, AI, and Cloud infrastructure.
- Verified certification registry covering credentials from Google, Cisco, Udacity, Microsoft, and HackerRank.

### 5. Technical Experience
- Chronological leadership and technical facilitation record.
- Covers contributions as Committee Member at i Club UWU and Session Presenter for Microsoft Learn Student Ambassadors.

### 6. Projects Showcase Engine
- Real-world production showcases including n8n Autonomous Triage Engines, Crypto News Pipeline, and Full-Stack Web Applications.
- Interactive cursor-following card preview mechanism on desktop viewports.
- Integrated modal inspection system for detailed workflow architecture breakdowns.

### 7. Skills Evolution Pipeline (Horizontal S-Curve)
- Pinned 300vh scroll runway translating vertical user wheel input into horizontal canvas navigation.
- Physics-based momentum dampening utilizing spring transforms.
- Synchronized SVG path rendering displaying a connected neon data bus across three engineering phases.

### 8. Direct Dispatch and Privacy-Preserving Telemetry
- Client-side form dispatch powered by Web3Forms REST API (zero server footprint).
- Regional-level interactive Google Maps container with dark CSS inversion filters (preserves personal residential privacy).
- Fully validated user input fields with error boundary fallbacks.

### 9. Interactive HUD Canvas Footer
- High-efficiency HTML5 2D canvas rendering an interactive reticle tracking cursor coordinates.
- Real-time time synchronization calibrated to Sri Lanka Standard Time (UTC+5:30).
- Fully responsive display typography wordmark.

---

## Technology Specifications

| Layer | Implementation |
| :--- | :--- |
| Core Framework | React 19 (JavaScript / JSX) |
| Build Pipeline | Vite Engine |
| Styling Framework | Tailwind CSS v4 |
| Motion Engine | Framer Motion (useScroll, useSpring, useTransform) |
| Typography | Anton, Space Grotesk, Noto Multi-Script (Google Fonts) |
| Iconography | React Icons (FontAwesome, Simple Icons) |
| Dispatch API | Web3Forms REST Endpoint |

---

## Directory Structure

```text
portfolio/
├── public/
│   ├── favicon.svg              # Vector brand monogram
│   ├── profile.png              # Primary display portrait
│   └── resume.pdf               # Static downloadable curriculum vitae
├── src/
│   ├── assets/
│   │   └── projects/            # Optimized project preview assets
│   ├── components/
│   │   ├── Loader.jsx           # Initial load sequence and counter
│   │   ├── Navbar.jsx           # Floating navigation capsule with ScrollSpy
│   │   ├── Hero.jsx             # Visual introduction and multilingual cycler
│   │   ├── About.jsx            # Biography, tech grid, and credentials
│   │   ├── Experience.jsx       # Leadership and community timeline
│   │   ├── Projects.jsx         # Case studies and workflow modal inspection
│   │   ├── Skills.jsx           # Pinned horizontal S-curve skills runway
│   │   ├── Contact.jsx          # Dispatch form and regional mapping
│   │   └── Footer.jsx           # Interactive canvas reticle and time sync
│   ├── App.jsx                  # Master orchestration component
│   ├── index.css                # Global theme tokens and Tailwind directives
│   └── main.jsx                 # Application entry point
├── .env.example                 # Environment variable definition schema
├── .gitignore                   # Version control exclusion rules
├── package.json                 # Dependency manifests and scripts
└── vite.config.js               # Vite build configuration
```
## Local Development Workflow
### Prerequisites
```bash
Node.js (v18.0.0 or higher recommended)
npm or pnpm package manager
```

### Installation
1. Clone the remote repository:
> git clone https://github.com/hithursan/portfolio.git<br>
> cd portfolio 

2. Install all dependencies:
> npm install

3. Configure Environment Variables:
 **Create a .env file in the root directory:**
>cp .env.example .env
**Populate the environment variable with your Web3Forms access key:**
>VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here

4. Launch the local development server:
> npm run dev

5. The application will be accessible at http://localhost:5173.
> Generate production build:
> npm run build

## Security and Privacy Guidelines
<ul>
<li>Environment Isolation: All communication keys are managed through Vite client-side environment configurations (.env) and explicitly ignored in version control via .gitignore.</li>

<li>Location Obfuscation: Map telemetry provides regional city coordinates (Batticaloa, Sri Lanka) rather than granular residential addresses to protect personal data.</li>
<li>Form Sanitization: Form input payloads are sanitized prior to JSON transport.</li>
</ul>

## License
This project is open-source software licensed under the MIT License.

## Live Demo
```bash
https://htr-portfolio-gikk.vercel.app/
```

##  Author

**Hithursan Navaretnarasa**

---
<div align="center" font-wight=800>
Crafted with ❤️ for the modern connoisseu#
</div>
