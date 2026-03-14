# Monika Patel — 3D AI Portfolio

A futuristic, interactive 3D portfolio website built with Next.js, React Three Fiber, TailwindCSS, and Framer Motion. Designed to feel like an AI laboratory / data science control center.

---

## ✦ Features

- **3D Neural Network** background in the Hero section (React Three Fiber)
- **3D Skill Orbs** — floating, orbiting skill labels in a 3D canvas
- **3D Project Cards** — holographic floating cards in the Project Lab
- **Particle network** background (canvas-based)
- **Custom cursor** with ring follower
- **Animated hero** with typed role cycling
- **Scroll-triggered animations** (Framer Motion)
- **Animated skill bars**
- **Interactive career timeline**
- **IEEE publication link**
- **Contact form** + all social links
- **Fully responsive** — mobile, tablet, desktop
- **SEO optimized** with meta tags

---

## 🗂 Folder Structure

```
monika-3d-portfolio/
├── config/
│   └── personal.js         ← ✦ EDIT THIS to update all info site-wide
├── components/
│   ├── 3d/
│   │   ├── NeuralNetwork.js    ← Three.js neural net background
│   │   ├── SkillOrbs.js        ← Orbiting 3D skill labels
│   │   └── ProjectCard3D.js    ← Floating 3D project panels
│   ├── sections/
│   │   ├── HeroSection.js      ← Hero with 3D canvas
│   │   └── AllSections.js      ← All other sections
│   └── ui/
│       ├── Navbar.js
│       └── FadeIn.js
├── pages/
│   ├── _app.js             ← Global cursor + particles
│   ├── _document.js        ← HTML head / SEO meta
│   └── index.js            ← Main page
├── public/
│   ├── monika-photo.jpg    ← Profile photo
│   └── Monika_Patel_Resume.pdf  ← Add your resume here
├── styles/
│   └── globals.css
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Install dependencies
```bash
cd monika-3d-portfolio
npm install
```

### 2. Add your resume PDF
```
public/Monika_Patel_Resume.pdf
```

### 3. Run development server
```bash
npm run dev
# → http://localhost:3000
```

### 4. Build for production
```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel (recommended)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your repo — framework auto-detected as Next.js
4. Click **Deploy**

Done in ~60 seconds. Live at `https://your-project.vercel.app`

---

## ✏️ How to Update Your Info (Easy!)

**All personal information is stored in ONE file:**

```
config/personal.js
```

Just edit the values in that file and every section of the site updates automatically — Hero, About, Contact, Footer, SEO meta, and all buttons.

### Fields you can update:

| Field | Description |
|---|---|
| `name` | Your full name |
| `email` | Your email address |
| `phone` | Your phone number |
| `phoneTel` | Your phone in tel: format |
| `location` | Your city/country |
| `linkedin` | Full LinkedIn URL |
| `github` | Full GitHub URL |
| `resumeFile` | Path to your resume in /public |
| `roles` | Array of typed roles in hero |
| `stats` | Impact statistics |
| `about` | Your bio paragraph |

### To update your profile photo:
Replace `public/monika-photo.jpg` with your new photo (keep the same filename, or update `src` in `HeroSection.js`).

### To update your resume:
Replace `public/Monika_Patel_Resume.pdf` (keep the same filename, or update `resumeFile` in `config/personal.js`).

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | React framework |
| React Three Fiber | 3D WebGL rendering |
| Three.js | 3D graphics engine |
| @react-three/drei | Three.js helpers |
| Framer Motion | Animations |
| TailwindCSS | Utility styling |
| GSAP | (available for advanced animations) |

---

## 📬 Contact

**Monika Patel** · monikapatel65402@gmail.com · 443-713-7877 · New York, USA

LinkedIn: https://www.linkedin.com/in/monika-patel-844b34228/
GitHub: https://github.com/Monikapatel65402
Publication: https://ieeexplore.ieee.org/document/10104621
