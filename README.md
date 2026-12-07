# Rehan R. Chougale — Official Executive Portfolio

An ultra-modern, high-performance portfolio engineered with **React 19, Tailwind CSS v4, Framer Motion, and Lucide Icons**. Showcases dual expertise in **Enterprise Microservices Consulting** at India's leading software MNC and **Technical Training Leadership** as CTO at **Apt-Tech Solutions** (mentoring 7,000+ engineers across 32+ partner universities).

---

## 🌟 Key Features & Improvements Over Previous Version

1. **Dual Theme Architecture (Dark / Light)**:
   - **Dark Mode (Default)**: Deep obsidian `#070b14` canvas with vibrant ambient mesh glows in Electric Purple (`#8B5CF6`), Neon Pink (`#EC4899`), and Cyber Cyan (`#06B6D4`).
   - **Light Mode**: Ultra-crisp executive styling with subtle frosted elevations, high contrast typography, and clean slate surfaces.
   - Smooth transition persisted via `localStorage`.

2. **Fluid Framer Motion Animations**:
   - Interactive animated metrics counters (7,000+ Students, 32+ Partner Institutes, 4+ Years Experience, 85% Placement Success).
   - Dynamic profile centerpiece with glowing orbital gradient borders and floating technology chips.
   - Animated skill mastery meters that smoothly charge up on viewport entry.
   - Dual-row infinite marquee carousel for genuine seminar and auditorium photos across 32+ partner engineering campuses.
   - Smooth layout transitions, modal entrance springs, and button magnetic interactions.

3. **High-Impact Sections**:
   - **Hero Section**: Live availability radar badge ("Available for Corporate Consulting & Campus Bootcamps"), dual-role tags, punchy headlines, quick WhatsApp link, and profile centerpiece.
   - **Dual Career Journey (Experience)**: Interactive toggle comparing **Apt-Tech Solutions (CTO & Lead Trainer)** and **Leading Software MNC (Technical Consultant)** with verifiable enterprise milestones.
   - **Technical Mastery (Skills)**: Tabbed filterable matrix covering Languages & Backend, Cloud & Microservices, Databases & In-Memory, and QA/Engineering Tools, with real-time keyword search.
   - **Training In Action (Gallery)**: Interactive lightbox featuring real campus training photos from universities and colleges across India.
   - **Education & Certifications**: Shivaji University B.Tech (85.5% Distinction), HSC (93.6%), SSC (91.4%) + AWS, Azure AZ-900, Capgemini Full-Stack, and Java Enterprise credentials.
   - **Student & Partner Testimonials**: Endorsements from placed engineers at Capgemini, TCS Digital, Infosys, Cognizant, Wipro, and institutional heads.
   - **Interactive Contact & Consultation Booking**: Direct copy buttons for email (`rehanchougle2000@gmail.com`) and phone (`+91 7588171372`), plus interactive inquiry form.

4. **Modern Typography & Styling**:
   - Primary Headings: **Outfit** & **Syne** (geometric, stylish, high-tech modern).
   - Body & Code: **Plus Jakarta Sans** & **JetBrains Mono**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or v20+)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd rehan_sir_portpolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Production Build

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

### Deploy to Cloudflare Pages

The project is ready for Cloudflare Pages (`wrangler.toml`, `public/_headers`, `.node-version`).

**Option A: connect the Git repository (auto-deploys on every push)**

1. Push this repository to GitHub or GitLab.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repository.
3. Use these build settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(leave empty)* |
| Environment variable | `NODE_VERSION` = `22` *(optional, `.node-version` already sets it)* |

4. Click **Save and Deploy**. The site goes live at `https://<project-name>.pages.dev`; add a custom domain under **Custom domains** if needed.

**Option B: deploy from this computer with Wrangler**

```bash
# One-time: sign in to your Cloudflare account in the browser
npx wrangler login

# Build and upload dist/ to Cloudflare Pages
npm run deploy
```

The first run creates the `rehan-chougale-portfolio` Pages project (name set in `wrangler.toml`).

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Celebration Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Fonts**: Outfit, Plus Jakarta Sans, Syne, JetBrains Mono

---

## 📬 Contact & Engagements

- **Email**: `rehanchougle2000@gmail.com`
- **Phone / WhatsApp**: `+91 7588171372`
- **LinkedIn**: [linkedin.com/in/rehan-chougale-89634918a](https://www.linkedin.com/in/rehan-chougale-89634918a)
- **Location**: India (Open for remote consulting & on-site university bootcamps)
