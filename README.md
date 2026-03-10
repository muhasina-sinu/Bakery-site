# 🧁 Sweet Crumbs Bakery

A modern, responsive website for a fictional bakery built as a portfolio project. Built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)

---

## 📸 Features

- 🏠 **Home** — Hero section, featured products, about preview, testimonials, CTA
- 📖 **About** — Bakery story, mission & values
- 🍰 **Menu** — Filterable product grid with categories (Cakes, Pastries, Breads, Cookies)
- 📬 **Contact** — Contact form, bakery info, opening hours, map placeholder
- 📱 **Fully responsive** — Looks great on mobile, tablet, and desktop
- 🎨 **Soft bakery palette** — Cream, brown, pastel pink color scheme

---

## 📁 Project Structure

```
sweet-crumbs-bakery/
├── public/                   # Static assets
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── about/
│   │   │   └── page.tsx      # About page
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx  # Client-side contact form
│   │   │   └── page.tsx      # Contact page
│   │   ├── menu/
│   │   │   ├── layout.tsx    # Menu layout (metadata)
│   │   │   └── page.tsx      # Menu page with filter
│   │   ├── globals.css       # Global styles & Tailwind theme
│   │   ├── layout.tsx        # Root layout (Navbar + Footer)
│   │   └── page.tsx          # Homepage
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx    # Sticky navigation bar
│   │   │   └── Footer.tsx    # Site footer
│   │   └── ui/
│   │       ├── Common.tsx    # SectionHeading, ButtonLink
│   │       ├── ProductCard.tsx    # Reusable product card
│   │       └── TestimonialCard.tsx # Testimonial card
│   └── data/
│       ├── featured.ts       # Featured products data
│       ├── menu.ts           # Full menu items data
│       └── testimonials.ts   # Customer testimonials data
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** (comes with Node.js)

### Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd sweet-crumbs-bakery
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

---

## 🎨 Color Palette

| Color        | Hex       | Usage              |
| ------------ | --------- | ------------------ |
| Cream        | `#FFF8F0` | Backgrounds        |
| Brown        | `#5C3D2E` | Primary text/buttons |
| Brown Dark   | `#3E2723` | Headings, dark sections |
| Pastel Pink  | `#F4B8C1` | Accents, CTAs      |
| Pink Light   | `#FDE2E7` | Section backgrounds |
| Warm White   | `#FFFDF9` | Page background    |

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Images:** [Unsplash](https://unsplash.com/) (placeholder images)
- **Fonts:** Geist Sans & Geist Mono (via `next/font`)

---

## 📝 License

This is a portfolio/demo project. Feel free to use it as a reference or starting point for your own projects.
