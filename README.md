# G. Dhanesh — Premium ECE & IoT Portfolio Website

A modern, highly polished, and responsive personal portfolio website for **G. Dhanesh**, an Electronics and Communication Engineering (ECE) student at Sri Eshwar College of Engineering, specializing in **Embedded Systems, IoT, Sensor Interfacing, and Full-Stack Development**.

The theme is styled around a **dark, futuristic engineering lab aesthetic** featuring glowing borders, glassmorphism dashboard cards, clean interactive timelines, and custom-designed animated SVG schemas (e.g. ESP32 board telemetries and laser scattering optical pipelines).

---

## 🛠️ Technology Stack
* **Framework:** React 19 + Vite 8
* **Styling:** Tailwind CSS v4.0 (CSS-first config)
* **Animation:** Framer Motion (for number counters, scroll reveals, and transitions)
* **Icons:** Lucide React (technical/engineering icons)
* **Hosting Platform:** GitHub + Vercel

---

## 📂 Project Structure
```text
src/
├── components/          # Reusable UI Section Components
│   ├── About.jsx        # Academic bio and spec sheet
│   ├── Certification.jsx# Certificate showcases
│   ├── Coding.jsx       # SkillRack digital counter
│   ├── Contact.jsx      # Form with email-validation & direct triggers
│   ├── Education.jsx    # Highlighted chronological timelines
│   ├── Experience.jsx   # Timeline for MERN Full-Stack internship
│   ├── FocusAreas.jsx   # Interactive control panels for focus areas
│   ├── Footer.jsx       # Engineering blueprint border and copyright details
│   ├── Hero.jsx         # Analog-to-Digital instrument flow schematic
│   ├── Navbar.jsx       # Thin navigation border with opportunities light
│   └── FeaturedProject.jsx# Featured microplastics project and flow diagram
├── data/
│   └── portfolio.js     # CENTRAL DATA STORE (Easy updates)
├── App.jsx              # Main page assembly
├── index.css            # Tailwind directives, custom engineering grid styles
└── main.jsx             # React DOM injection point
```

---

## 🔄 Updating Portfolio Content (Centralized Data)
To update the contents of the website (adding new projects, upgrading CGPA, changing phone numbers, or updating social handles), you only need to edit **one single file**:

📍 **`src/data/portfolio.js`**

### Modifiable Data Fields:
1. **Personal Information:** Edit `personalInfo` (name, title, bio, email, phone, and links for GitHub, LinkedIn, and SkillRack).
2. **Specializations:** Modify `focusAreas` to adjust titles, icons, or descriptions of "What I Build".
3. **Education Milestones:** Edit `education` array to add degrees or update grades/CGPA.
4. **Featured Projects:** Edit `featuredProject` to update descriptions, highlights, tab details, or data pipeline steps.
5. **Experience / Internships:** Modify `experience` to append new professional internships.
6. **Skills List:** Grouped by `programming`, `web`, `tools`, and `ide` to represent skills in structured cards.
7. **Certifications:** Modify `certifications` to add new courses or credential links.

---

## 🚀 Development & Building

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Setup
Install all required node packages:
```bash
npm install
```

### 3. Run Locally (Dev Mode)
Launch the local Hot-Module-Replacement (HMR) development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### 4. Build for Production
Bundle and optimize the app for deployment (outputs static files to `dist/`):
```bash
npm run build
```

### 5. Preview Production Build
Serve the built files locally to verify compilation:
```bash
npm run preview
```

---

## 🌐 Deployment to Vercel
This repository is pre-configured for instant zero-config deployments on **Vercel**:

1. Push your code to your **GitHub** repository.
2. Go to [Vercel Dashboard](https://vercel.com/) and click **Add New > Project**.
3. Import your GitHub repository.
4. Keep default settings (Vercel automatically detects React + Vite configuration) and click **Deploy**.
