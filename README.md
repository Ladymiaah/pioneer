# Pioneer

A modern, responsive landing page built with **Next.js 16**, **React 19**, and **Tailwind CSS**. Pioneer showcases AI-powered productivity tools and features, designed to highlight autonomous intelligence capabilities and enterprise solutions.

## 🚀 Features

- **Hero Section** — Compelling headline with call-to-action buttons ("Get Started" and "Book a Demo")
- **Brand Showcase** — Display trusted partner logos and brands
- **API Tools Section** — Highlight key AI capabilities:
  - Personalization
  - Proactivity
  - Small Models
- **Careers Section** — Open job positions with clean, responsive cards
  - Research positions
  - Development roles
  - Marketing opportunities
- **Blog/Resources Section** — Showcase insights and knowledge
- **Fully Responsive Design** — Optimized for mobile, tablet, and desktop screens
- **Modern UI** — Dark theme with accent colors (orange/red tones)

## 📋 Project Structure

```
pioneer/
├── app/
│   ├── components/         # Reusable React components
│   ├── HeroSection.tsx     # Hero banner section
│   ├── Header.tsx          # Navigation header
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── public/                 # Static assets (images, icons)
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS config
├── next.config.ts          # Next.js configuration
└── README.md               # This file
```

## 🛠️ Tech Stack

- **Framework:** Next.js 16.0.3
- **React:** 19.2.0
- **Styling:** Tailwind CSS 4.x
- **Icons:** Lucide React
- **Language:** TypeScript 5
- **Linting:** ESLint 9

## 📦 Installation

1. **Clone the repository:**

```bash
git clone <repository-url>
cd pioneer
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start the development server:**

```bash
npm run dev
```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start development server with hot reload |
| `npm run build` | Build for production                     |
| `npm start`     | Start production server                  |
| `npm run lint`  | Run ESLint to check code quality         |

## 🎨 Design & Styling

- **Color Scheme:** Dark theme with orange/red accent colors (#f25c28, #e55d2b, #db5d31)
- **Responsive Breakpoints:** Tailwind's default (sm, md, lg, xl)
- **Layout:** Flex-based responsive grid system
- **Typography:** Scalable text sizes using Tailwind utilities

### Responsive Utilities Used

- `w-full` / `sm:w-64` / `md:w-72` / `lg:w-80` — Responsive widths
- `text-3xl` / `sm:text-7xl` — Responsive font sizes
- `flex-col` / `sm:flex-row` — Responsive flexbox directions
- `gap-*` — Responsive spacing

## 🚀 Deployment

The project can be deployed to any Node.js hosting:

- **Build:** `npm run build`
- **Start:** `npm start`
- **Port:** Runs on port 3000 by default

## 📄 Page Structure

### Home Page (`/`)

- Hero banner with promotional badge
- Main headline and description
- Call-to-action buttons
- Hero image
- Brand showcase

### Features Page

- API tools showcase
- Job openings section
- Blog/resources section
- Additional CTAs

## ✨ Component Overview

### HeroSection

Located in `app/HeroSection.tsx`, displays:

- Welcome badge with free trial offer
- Main headline with highlighted text
- Descriptive subtitle
- Dual CTA buttons (Get Started & Book Demo)
- Hero imagery
- Trusted brands section

### Feature Components

## 🔧 Configuration

### Next.js Config

- Image optimization enabled
- TypeScript strict mode
- ESLint integration

### Tailwind CSS

- PostCSS 4 integration
- Responsive mobile-first approach
- Custom color palette (dark theme)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)
