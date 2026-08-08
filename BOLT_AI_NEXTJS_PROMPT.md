# BOLT AI PROMPT — Convert React + Vite Portfolio to Next.js (App Router)

Paste everything between the markers below into Bolt AI as a single prompt. It contains ALL the theme data, component structure, styling details, and content needed to rebuild this exact portfolio in Next.js in one go.

---

BEGIN PROMPT
---

I want you to rebuild my personal portfolio website from React + Vite into **Next.js 14 (App Router) with Tailwind CSS v4**. Reproduce the EXACT same design, layout, colors, animations, and content. Do NOT simplify or restyle anything — keep it pixel-identical. Use modern, clean, production-ready Next.js patterns. Use **Client Components** ("use client") wherever state/event handlers AOS effects are needed, and Server Components for static sections.

## 1. Tech Stack
- Next.js 14+ (App Router), React 18+
- Tailwind CSS v4 (works with `@import "tailwindcss"` in globals.css)
- `lucide-react` for icons
- `aos` (Animate On Scroll) for scroll animations
- `@fontsource/inter` and `@fontsource/fira-code` (or Google Fonts `Inter` + `Fira Code` via `<head>`)

## 2. Global Styling (globals.css)
Use this EXACT CSS foundation:
```css
@import "tailwindcss";

:root { font-family: 'Inter', system-ui, -apple-system, sans-serif; }

html { scroll-behavior: smooth; scroll-padding-top: 4rem; }

body {
  margin: 0;
  background-color: #020617;   /* slate-950 */
  overflow-x: hidden;
  color: #e2e8f0;              /* slate-200 */
}

* { box-sizing: border-box; }

img, svg { display: block; max-width: 100%; height: auto; }

/* Custom scrollbar */
::-webkit-scrollbar { width: 10px; }
::-webkit-scrollbar-track { background: #0f172a; }
::-webkit-scrollbar-thumb { background: #334155; border-radius: 5px; }
::-webkit-scrollbar-thumb:hover { background: #475569; }

code, pre { font-family: 'Fira Code', monospace; }

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee var(--marquee-duration, 40s) linear infinite;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) { .animate-marquee { animation: none; } }
```

## 3. THEME DESIGN SYSTEM

### Color Palette (core)
- **Background (page):** `#020617` (slate-950)
- **Section alt background:** `bg-slate-900/40` (used on Skills, Projects, Contact sections)
- **Card background:** `bg-slate-800/50`
- **Card border:** `border-slate-700/60`
- **Primary accent:** blue-500 (`#3b82f6`) — used for links, icons, section underline, dots, hover states
- **Secondary accent:** emerald-500/emerald-400 — used for "current/available" badges, green tech badges, status dot
- **Text primary:** white / slate-200
- **Text muted:** slate-400 / slate-500 / slate-600
- **Code syntax colors:** violet-400 (keywords), sky-400 (variables), emerald-400 (props), amber-300 (strings)

### Typography
- **Body font:** Inter (weights 300–700)
- **Mono font:** Fira Code (weights 400–500) — used for the logo, tags, code window, periods, role line, buttons
- **Hero name:** text-4xl → up to text-7xl, font-bold, leading tight
- **Section titles:** text-2xl → text-4xl, font-bold, white, centered, with a blue underline bar (`h-1 w-16 rounded-full bg-blue-500`)

### Reusable Styling Patterns
- **Cards:** `rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6`, hover → `hover:border-blue-500/50`
- **Badge variants:**
  - default: `bg-slate-700/60 text-slate-300 border border-slate-600/50`
  - blue: `bg-blue-500/15 text-blue-400 border border-blue-500/30`
  - green: `bg-emerald-500/15 text-emerald-400 border border-emerald-500/30`
  - Badge element: `inline-block px-3 py-1 text-xs font-medium rounded-full`
- **Section wrapper:** max-w-5xl centered, `px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24`, `overflow-hidden`
- **AOS animation attributes used:** `fade-up`, `fade-down`, `fade-right`, `fade-left`, `zoom-in`, with staggered `data-aos-delay` (e.g. `i * 100`, `i * 120`, `150`)

## 4. AOS Scroll Animation Hook
Initialize AOS in the root layout (client):
```js
AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 80 });
```
Apply `data-aos` attributes throughout the components exactly as described per section below.

## 5. PAGE STRUCTURE (Root Layout + Single Page)
The site is a **single-page** portfolio with anchor navigation. Sections in order:
1. Navbar (fixed) → `#home`
2. Hero → `#home`
3. About → `#about`
4. Skills → `#skills`
5. Experience → `#experience`
6. Projects → `#projects`
7. Education & Certifications → `#education`
8. Contact → `#contact`
9. Footer
10. PhoneModal (overlay, not a section)

The root layout should set up the html/body background, Google Fonts (Inter + Fira Code), and metadata (title: "Shubham Sharma — Full Stack Developer", description mentioning React.js, Node.js, MongoDB, PostgreSQL).

## 6. NAVBAR (Client Component — has scroll state + mobile menu)
- Fixed at top, `z-40`, height `h-16`, `max-w-6xl` inner container.
- On scroll > 30px: `bg-slate-900/90 backdrop-blur-md`; otherwise transparent.
- Logo: `Terminal` icon (blue-500) + `{first name}<span class="text-blue-500">_</span>` in mono font. Link to `#home`.
- Desktop nav links (from navLinks below) — text-slate-300 hover:text-white, `px-3 py-2 text-sm`.
- Mobile: hamburger `Menu`/`X` icon (lucide), toggles a dropdown panel `bg-slate-900 border-t border-slate-800` with stacked links.
- Receives `onContactClick` prop from parent (used to open the PhoneModal).

## 7. HERO (id="home")
- Full viewport height section (`min-h-[100svh]`), centered content, `pt-24 pb-14`.
- **Background layer:** `bg-slate-900` with a subtle grid overlay (opacity 0.07, 40px grid lines via linear-gradient) + two blurred glow blobs:
  - top-left: `bg-blue-500/20 blur-3xl` large circle
  - bottom-right: `bg-emerald-500/10 blur-3xl` large circle
- **Grid layout:** `md:grid-cols-[1.1fr_0.9fr]`, left text, right code window.
- **Left column:**
  - Status pill: rounded-full border `border-emerald-500/30 bg-emerald-500/10`, with a pinging green dot + mono text `$ status: available` in emerald-400.
  - Name headline (from data).
  - Role line in mono, blue-400: `<span class="text-slate-500">&#60;</span>{role}<span class="text-slate-500">&#47;></span>`
  - Tagline with `// ` prefix in slate-600.
  - Tech badges: React.js (blue), Node.js (blue), MongoDB (green), PostgreSQL (green).
  - Button: `> view_projects` linking to `#projects`, mono text, `border border-slate-600 hover:border-blue-500 hover:text-white`, rounded-xl.
- **Right column:** a stylized **CodeWindow** titled `developer.js` with a colored glow behind it (`bg-gradient-to-tr from-blue-500/30 to-emerald-400/20 blur-2xl`). Code lines highlighted with syntax colors (violet/sky/emerald/amber). If a profile image exists, show it as a small rounded thumbnail at bottom-right. (profileImage is null, so just render the code window.)

## 8. CODEWINDOW (reusable UI component)
- `max-w-md`, `rounded-xl`, `border border-slate-700/80`, `bg-slate-900/90`, `backdrop-blur`.
- Header bar (`bg-slate-800/60 border-b border-slate-700/60`): three traffic-light dots (rose-500, amber-500, emerald-500) + mono filename title.
- Body: a table with line numbers (slate-600, right-aligned) and code lines (slate-300), `font-mono text-[13px]`, hover row `bg-slate-800/40`.

## 9. ABOUT (id="about")
- SectionTitle: "About Me" / subtitle "A quick introduction".
- Grid: `md:grid-cols-2 lg:grid-cols-3`.
- Left card (col-span-2, `data-aos="fade-right"`): about paragraph in slate-300.
- Right column (space-y-4, `data-aos="fade-left"` delay 150): two cards —
  - **Location** card: `MapPin` icon (blue-500) + label + value.
  - **Languages** card: `Languages` icon (blue-500) + label + default Badges for each language (English, Hindi, Punjabi).

## 10. SKILLS (id="skills", className="bg-slate-900/40")
- SectionTitle: "Skills" / "Tools and technologies I work with".
- Grid: `sm:grid-cols-2 xl:grid-cols-3`, gap-5.
- Each skill group card: `data-aos="zoom-in"` with delay `i*100`. Has category heading (white, semi-bold) + a wrap of tech chips: `rounded-lg border border-slate-600/50 bg-slate-700/60 px-3 py-1.5 text-sm text-slate-200`, hover → `hover:border-blue-500/30 hover:bg-blue-500/15 hover:text-blue-300`.

## 11. EXPERIENCE (id="experience") — Timeline
- SectionTitle: "Experience" / "My professional journey".
- Timeline: vertical line (`w-px bg-slate-700`) on left; each item has a dot (blue-500 with slate-800 border ring) at the line.
- Each card (`data-aos="fade-up"` delay `i*120`): title with `Briefcase` icon (blue-500), company · location, period in mono slate-400, "Current" green Badge if current, and a bullet list — each bullet `ChevronRight` icon (blue-500) + slate-300 text.

## 12. PROJECTS (id="projects", className="bg-slate-900/40") — Scrollable Cards
- SectionTitle: "Projects" / "Selected work I've shipped".
- **Scroll logic (IMPORTANT — keep this behavior):**
  - On mobile (below 640px): cards stack **vertically** in a scrollable column (`max-h-[560px] overflow-y-auto`), with up/down arrow buttons on the right.
  - On desktop (≥640px): cards are in a **horizontal scrollable row** (`overflow-x-auto flex gap-6`), with left/right arrow buttons.
  - Arrow buttons appear only when there are more than 3 projects (there are only 2, so hide nav unless list overflows — replicate the same logic).
  - Edge fade gradients on the scroll container (from-slate-950) shown when scrollable.
- **ProjectCard:** fixed width `w-full sm:w-[300px] lg:w-[360px] flex-shrink-0`, `bg-slate-800/50 border border-slate-700/60 rounded-2xl overflow-hidden`, hover → `hover:border-blue-500/50 hover:-translate-y-1`. Image top (`h-44 object-cover`, `group-hover:scale-105`, lazy loaded) with a bottom gradient overlay (`from-slate-900/80 to-transparent`). Body: title (white semibold), bullet points (`›` prefix in blue-500), and stack of blue Badges for tech.
- Use `useRef`, `useState`, `useEffect`, `useCallback` for scroll state and axis detection via `window.matchMedia('(min-width: 640px)')`.

## 13. EDUCATION & CERTIFICATIONS (id="education")
- SectionTitle: "Education & Certifications" / "Academic background and achievements".
- Two-column grid (`md:grid-cols-2`).
- **Left column (Education, `data-aos="fade-right"`):** heading with `GraduationCap` icon (blue-500). Each education card (`data-aos="fade-up"` delay `i*100`): degree (white medium), "Current" green Badge if applicable, institution (slate-300), period (mono slate-400) + score (blue-400).
- **Right column (Certifications, `data-aos="fade-left"` delay 100):** heading with `Award` icon (blue-500). Each cert row (`data-aos="fade-up"` delay `i*100`): a blue icon box (`bg-blue-500/15 text-blue-400 rounded-xl h-10 w-10`) + title (white) + issuer (slate-400).

## 14. CONTACT (id="contact", className="bg-slate-900/40")
- SectionTitle: "Get In Touch" / "Let's build something great together".
- 3 contact cards grid (`sm:grid-cols-2 lg:grid-cols-3`, max-w-4xl):
  - **Phone** — opens PhoneModal (button, `onPhoneClick`).
  - **Email** — `mailto:` link.
  - **LinkedIn** — external link (custom LinkedIn SVG icon).
- Card design: centered, `h-12 w-12 rounded-xl bg-blue-500/15 text-blue-400` icon box (scale on hover), label (slate-400, xs), value (white, sm, break-all).
- Bottom: `MapPin` icon + location text centered in slate-400.

## 15. FOOTER
- `border-t border-slate-800 py-8 px-4`, `max-w-5xl`. Centered/space-between text: `© {year} {name}` in slate-500. (Single line only.)

## 16. PHONE MODAL (overlay — Client Component)
- Shown via state `phoneOpen` in the root page. Rendered when open.
- Fixed overlay `z-50`, dimmed `bg-black/70 backdrop-blur-sm`, click outside to close.
- Modal card: `bg-slate-800 border border-slate-700 rounded-2xl p-8 max-w-sm shadow-2xl`, close `X` button top-right.
- Title "Get in Touch", shows phone number, then two buttons:
  - **WhatsApp** (emerald-500, `wa.me/<number>` link) — `MessageCircle` icon.
  - **Call** (blue-600, `tel:` link) — `Phone` icon.
  - Buttons: rounded-xl, hover scale, active scale-95.

## 17. EXACT CONTENT DATA (Portfolio Data)
Use this EXACT data in a `data/portfolioData.js` (or `lib/data.js`) file:

```js
export const personal = {
  name: 'Shubham Sharma',
  role: 'Full Stack Developer',
  tagline: 'React.js · Node.js · MongoDB · PostgreSQL',
  location: 'Chandigarh, India',
  phone: '+91 98152 51123',
  email: 'shubhamsharma01009@gmail.com',
  linkedin: 'https://linkedin.com/in/shubhamsharma',
  profileImage: null,
  about:
    'I am a passionate Full Stack Developer completed my MCA at Chandigarh University. I build scalable web applications for international clients, with hands-on experience in real-time systems, payment gateway integrations, and RESTful APIs. I thrive in agile cross-functional teams and am focused on clean, production-ready code.',
};

export const skills = [
  { category: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Django'] },
  { category: 'Databases', items: ['MongoDB', 'PostgreSQL'] },
  { category: 'Real-time & Payments', items: ['Socket.IO', 'WebSockets', 'Stripe', 'Razorpay', 'RazorpayX', 'Tremendous'] },
  { category: 'Tools & Others', items: ['Git', 'Agile/Scrum', 'Cron Jobs', 'Redux Toolkit'] },
];

export const experiences = [
  {
    id: 1,
    title: 'Junior Full Stack Developer',
    company: 'iArt Technologies Pvt. Ltd.',
    location: 'Mohali, India',
    period: 'Jan 2025 – Present',
    current: true,
    points: [
      'Build and maintain scalable web applications using React.js, Node.js, Django, MongoDB, and PostgreSQL for international clients.',
      'Design and develop secure RESTful APIs, role-based access control systems, and real-time features using Socket.IO/WebSockets.',
      'Integrate payment gateways (Stripe, Razorpay, RazorpayX, Tremendous) for payment processing, wallet management, and global payouts.',
      'Collaborate in agile cross-functional teams with a focus on performance optimization, clean code, and production-ready delivery.',
    ],
  },
  {
    id: 2,
    title: 'Full Stack Developer Intern (MERN)',
    company: 'Devex Hub Pvt. Ltd.',
    location: 'Mohali, India',
    period: 'Jun 2023 – Dec 2023',
    current: false,
    points: [
      'Completed 6-month industrial training in MERN stack development, building REST APIs in Node.js, implementing Redux state management, and working on API integrations and client-side routing.',
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Food Order Management System',
    tech: ['React.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'Socket.IO', 'Stripe', 'POS'],
    image: 'https://images.pexels.com/photos/6424584/pexels-photo-6424584.jpeg?auto=compress&cs=tinysrgb&w=800',
    points: [
      'Engineered a scalable restaurant management platform for a US client with 5 hierarchical user roles and granular permission management.',
      'Built real-time order tracking and live updates via Socket.IO/WebSockets; integrated POS systems for automatic order/menu/transaction sync.',
      'Implemented advanced Stripe payment workflows including payment hold, capture, and cancellation for reliable transaction management.',
    ],
  },
  {
    id: 2,
    title: 'Hint Game Platform',
    tech: ['React.js', 'Node.js', 'Socket.IO', 'Razorpay', 'RazorpayX', 'Tremendous', 'Cron Jobs'],
    image: 'https://images.pexels.com/photos/5125366/pexels-photo-5125366.jpeg?auto=compress&cs=tinysrgb&w=800',
    points: [
      'Developed a real-time puzzle and reward gaming platform serving users across Asia and America with automated game scheduling via cron jobs.',
      'Built live leaderboards, real-time gameplay updates, and a wallet/reward system using Socket.IO; winners receive prize money instantly.',
      'Integrated Razorpay, RazorpayX and Tremendous payout systems for secure domestic and international reward withdrawals.',
    ],
  },
];

export const education = [
  { id: 1, degree: 'Master of Computer Applications (MCA)', institution: 'Chandigarh University, Punjab', period: '2024 – 2026', score: 'CGPA: 8.75', current: true },
  { id: 2, degree: 'Bachelor of Computer Applications (BCA)', institution: 'Govt. College of Commerce & Business Administration, Chandigarh (Panjab University)', period: '2020 – 2023', score: '76.4%', current: false },
];

export const certifications = [
  { id: 1, title: 'ReactJS', issuer: 'Scaler' },
  { id: 2, title: 'NSS Grade-B', issuer: 'National Service Scheme' },
  { id: 3, title: 'VADA Certificate of Appreciation', issuer: 'Victory Against Drug Abuse' },
];

export const languages = ['English', 'Hindi', 'Punjabi'];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
```

## 18. HERO CODE WINDOW LINES (syntax-highlighted)
Render these exact lines in the code window (apply these colors): keywords violet-400, variable names sky-400, props emerald-400, string values amber-300:
```
const developer = {
  name: 'Shubham Sharma',
  role: 'Full Stack Developer',
  stack: ['React', 'Node', 'PostgreSQL', 'MongoDB'],
  status: 'available',
  ship: () => 'production-ready code',
}
```

## 19. Suggested Next.js File Structure
```
app/
  layout.js              (root layout: fonts, metadata, AOS init wrapper)
  page.js                (single page assembly + phoneOpen state)
  globals.css            (the CSS above)
  components/
    Navbar.jsx           (also could be navbar/ as slot)
    Hero.jsx
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Education.jsx
    Contact.jsx
    Footer.jsx
    ui/
      Section.jsx
      SectionTitle.jsx
      Badge.jsx
      CodeWindow.jsx
      PhoneModal.jsx
      BrandIcons.jsx
  data/portfolioData.js
  hooks/useAOS.js
```

## 20. Requirements
- Use `next/image` for the project images (with `unoptimized` or proper remotePatterns config in next.config for the pexels.com host) OR keep plain `<img>` to preserve exact look — your choice, but ensure images load.
- Keep all responsive breakpoints (sm/md/lg/xl) and hover states exactly as described.
- The nav links use smooth scrolling to section anchors (`scroll-behavior: smooth` + `scroll-padding-top: 4rem`).
- Ensure single-page anchor navigation works with Next.js routing (anchors inside the single page — no multi-page routes needed, but keep the hash links working).
- Make it fully responsive and mobile-first like the original.
- Do NOT add any extra sections, content, or redesign the layout. Match the original exactly.

Build it all in one go and make sure `npm run dev` works cleanly with no errors.

END PROMPT
---
