<div align="center">

# DevPortfolio — Akshit Phonsa

**Personal portfolio website of a Full-Stack Developer, built with Vue 3, Vite and Tailwind CSS.**

[![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![EmailJS](https://img.shields.io/badge/EmailJS-Contact-f97316)](https://www.emailjs.com/)
[![Google Sheets](https://img.shields.io/badge/Google_Sheets-Submissions-34a853?logo=googlesheets&logoColor=white)](https://developers.google.com/apps-script)

<!-- Add your deployed URL here: [**Live Demo »**](https://your-portfolio-url.com) -->

![Portfolio preview](public/assets/portfolio.png)

</div>

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Contact Form → Google Sheets](#-contact-form--google-sheets)
- [Customization](#-customization)
- [Deployment](#-deployment)
- [Contact](#-contact)

---

## 👋 About

A fast, responsive, single-page portfolio that shows my work as a **Full-Stack Developer**: the services I offer, my experience and skills, featured projects, certifications and awards, and testimonials. Visitors can reach me through a contact form that emails me and saves every message to a Google Sheet.

## ✨ Features

- 🎨 **Modern UI**: dark purple/pink gradient theme with glassmorphism accents
- 📱 **Fully responsive**: works on mobile, tablet and desktop
- 🎬 **Scroll animations** powered by [AOS](https://michalsnik.github.io/aos/)
- ⏳ **Loading screen** while the page first loads
- 🧭 **Sticky navbar** with smooth scrolling to each section, plus a **Back-to-Top** button
- 💼 **Projects showcase** with tech tags, live demo and source code links
- 🏆 **Certifications & Awards** gallery with an in-page image/PDF preview modal
- 📄 **Downloadable résumé (CV)**
- ✉️ **Contact form** that:
  - sends an email notification via **EmailJS**
  - saves each submission to a **Google Sheet** via **Google Apps Script**
  - validates input and shows a sending state
- 🔗 **Social links** and a native **Share** button (Web Share API)

## 🛠 Tech Stack

| Category      | Technologies                                                            |
| ------------- | ----------------------------------------------------------------------- |
| Framework     | [Vue 3](https://vuejs.org/) (Composition API & `<script setup>`)        |
| Build tool    | [Vite 7](https://vite.dev/)                                             |
| Styling       | [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite` plugin) |
| Animations    | [AOS – Animate On Scroll](https://github.com/michalsnik/aos)            |
| Icons         | Heroicons, Font Awesome, Iconify                                        |
| Contact form  | [EmailJS](https://www.emailjs.com/) + Google Apps Script → Google Sheets |

## 📂 Project Structure

```
Portfolio-Vue/
├── public/
│   └── assets/                 # Images, résumé, certificates & award PDFs
├── google-apps-script/
│   └── Code.gs                 # Apps Script web app that saves form submissions to Google Sheets
├── src/
│   ├── components/
│   │   ├── Navbar.vue
│   │   ├── Hero.vue            # Intro, CTA buttons, stats
│   │   ├── Service.vue         # Services offered
│   │   ├── About.vue
│   │   ├── ExperienceAndSkills.vue
│   │   ├── Projects.vue        # Project cards (edit the projects array here)
│   │   ├── Certifications.vue  # Certificates & awards with preview modal
│   │   ├── Contact.vue         # Contact info + form (EmailJS & Google Sheets)
│   │   ├── Testimonials.vue
│   │   ├── Footer.vue
│   │   ├── BackToTop.vue
│   │   └── LoadingSpinner.vue
│   ├── App.vue                 # Page layout & AOS setup
│   ├── main.js                 # App entry point
│   └── style.css               # Tailwind import & global styles
├── .env.example                # Template for environment variables
├── index.html
├── vite.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **20.19+** or **22.12+** (required by Vite 7)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/akshit-phonsa/Portfolio-Vue.git
cd Portfolio-Vue

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# then edit .env.local (see below)

# 4. Start the dev server
npm run dev
```

The site will be available at **http://localhost:5173**.

### Available Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the development server with hot reload |
| `npm run build`   | Build for production into `dist/`            |
| `npm run preview` | Preview the production build locally         |

## 🔐 Environment Variables

Create a `.env.local` file in the project root. Git ignores this file, so your values stay out of the repository.

| Variable                 | Description                                        |
| ------------------------ | -------------------------------------------------- |
| `VITE_GOOGLE_SCRIPT_URL` | URL of the deployed Google Apps Script web app (`…/exec`) |

```env
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

## 📊 Contact Form → Google Sheets

Each contact form submission is saved as a new row (**Timestamp, Name, Email, Subject, Message**) in a Google Sheet. An email notification is also sent through EmailJS.

1. Create a new **Google Sheet**, then open **Extensions → Apps Script**.
2. Replace the default code with the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and save.
3. Click **Deploy → New deployment** and choose type **Web app**:
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
4. Authorize the script and copy the **Web app URL** (it ends in `/exec`).
5. Paste it into `.env.local` as `VITE_GOOGLE_SCRIPT_URL`, then restart `npm run dev`.

> 💡 To check that it works, open the `/exec` URL in your browser. You should see `"Contact form endpoint is running"`.
>
> If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## 🎨 Customization

| What to change              | Where                                                   |
| --------------------------- | ------------------------------------------------------- |
| Name, tagline, stats        | `src/components/Hero.vue`                               |
| Projects                    | `projects` array in `src/components/Projects.vue`       |
| Certificates & awards       | Arrays in `src/components/Certifications.vue` + files in `public/assets/certificates` and `public/assets/appreciation` |
| Résumé                      | Replace `public/assets/resume1.pdf`                     |
| Contact details & EmailJS   | `src/components/Contact.vue`                            |
| Page title & favicon        | `index.html`                                            |
| Colors & theme              | Tailwind classes in the components / `src/style.css`    |

## 🌐 Deployment

The site is a static Vite build, so it can be hosted on **Vercel**, **Netlify**, **GitHub Pages**, **Cloudflare Pages** or similar.

```bash
npm run build   # output goes to dist/
```

- **Vercel / Netlify**: import the repository. Build command `npm run build`, output directory `dist`.
- Add `VITE_GOOGLE_SCRIPT_URL` to the host's **environment variables** before building. Vite only includes environment variables when it builds the site.

## 📬 Contact

**Akshit Phonsa**, Full-Stack Developer

- 💼 LinkedIn: [linkedin.com/in/akshit-phonsa](https://www.linkedin.com/in/akshit-phonsa/)
- 🐙 GitHub: [github.com/akshit-phonsa](https://github.com/akshit-phonsa/)
- 📍 Jammu, Jammu and Kashmir, India

---

<div align="center">

⭐ If you like this project, consider giving it a star!

© Akshit Phonsa. Personal content (photos, résumé, certificates) may not be reused without permission.

</div>
