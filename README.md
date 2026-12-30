# Nimat Razmjo - Senior DevOps Engineer Portfolio

A premium, high-performance portfolio built with **Next.js 16** and **Tailwind CSS**. This project showcases 12+ years of experience in software and DevOps engineering, focusing on scalable systems, cloud-native architecture, and high-traffic APIs.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4, tokens in `src/app/globals.css`, CSS-only motion
- **Dynamic Routing**: `nuqs` for search-param state management
- **Email/Newsletter**: Substack integration
- **Scheduling**: Google Calendar Appointments integration
- **Deployment**: Optimized for Vercel

## ✨ Key Features

- **Scalable Architecture**: Built using modern React patterns and server-side rendering for maximum performance.
- **Mimic-panel design**: Each project is drawn as the system it describes (`src/components/ui/flow-diagram.tsx`).
- **Newsletter Integration**: Custom-styled signup form that redirects to Substack for audience building and monetization.
- **Appointment Booking**: Integrated "Book a Meeting" system in the hero and navigation.
- **Engineering Notes**: A dynamic blog/article section with advanced filtering.
- **Mobile First**: Fully responsive design with a high-end mobile navigation experience.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm (or yarn / pnpm)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/nimatrazmjo/nimat.dev.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add:
   ```env
   GMAIL_USER=your_email@gmail.com
   GMAIL_APP_PASSWORD=your_app_password
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

## 📁 Project Structure

- `src/app`: Next.js App Router pages and global styles.
- `src/components`: Reusable UI components (Navbar, Hero, Projects, Articles, etc.).
- `src/actions`: Server-side logic for contact forms and integrations.
- `public/images`: Optimized assets including SVG logos and themes.

## 📄 License

© 2026 Nimat Razmjo. All rights reserved. Built with passion for technical excellence.
