# Prabudh Raghuram Portfolio - PRD

## Original Problem Statement
Build a single-page interactive portfolio website for Prabudh Raghuram targeting Data/Financial Analyst roles. Dark theme with gold/amber accent, mobile-first, recruiter-friendly. Includes: nav, hero, about, experience timeline, filterable projects, education, awards/certifications, contact form (MongoDB + optional Google Sheets), light/dark toggle.

## User Persona
- **Primary**: Recruiters/hiring managers for Data Analyst, Financial Analyst, Business Analytics roles
- **Secondary**: Prabudh himself (managing contact form submissions)

## Core Requirements
- Single-page portfolio with smooth scroll navigation
- Dark theme default with light/dark toggle
- Gold/Amber (#D4AF37) accent color
- Contact form storing submissions in MongoDB
- Google Apps Script code provided separately for optional Sheets integration
- Profile picture, social links (LinkedIn, GitHub, Email)

## What's Been Implemented (Jan 2026)
- **Navbar**: Sticky with glass effect, PR logo, 6 nav links, theme toggle, mobile hamburger menu
- **Hero**: London skyline background, floating gold particles, mouse-tracking glow, typing animation cycling 5 roles, animated rotating ring around profile, "Open to work" badge, "London, UK" location tag, LinkedIn/GitHub inline links, scroll indicator
- **Stats**: 5 animated counters (30% workload reduced, 99% accuracy, 5+ projects, 3 EU regions, 1M+ records)
- **About**: Bio paragraph + 26 skill chips organized in 5 categories with icons
- **Experience**: Timeline with 4 roles in chronological order (Student Tech Coordinator, COLT Analyst, Awaji Fellow, Student Consultant). Co-op removed per user request.
- **Projects**: 5 project cards with GitHub repo screenshots, image count badges, clickable modals with image carousels (navigation arrows, dot indicators, captions), long descriptions, impact highlights, tech stack, GitHub links. Interactive filter buttons (All, ML & Quant, Insurance & Risk, Data Engineering, Fraud Analytics)
- **Education**: 2 cards (MSc Westminster Distinction, BE VTU First Class)
- **Awards**: 4 award cards + 4 certification cards
- **Contact**: Form with name/email/message -> MongoDB via POST /api/contact, success/error states
- **Admin Panel**: Password-protected (REMOVED_SECRET), accessible via lock icon in footer. Shows all contact submissions in table, Refresh button, Download CSV button, Logout. Replaces Google Sheets need.
- **Scroll Progress Bar**: Gold bar at top of page showing scroll position
- **Footer**: Copyright, LinkedIn, GitHub, Email social links, admin trigger
- **Theme Toggle**: Dark/Light mode with localStorage persistence
- **Backend**: FastAPI with /api/contact (POST+GET), /api/admin/login, /api/admin/messages
- **Testing**: 100% pass (22 frontend + 8 backend tests)

## Tech Stack
- Frontend: React, Tailwind CSS, shadcn/ui, Framer Motion, Lucide React
- Backend: FastAPI, Motor (async MongoDB driver)
- Database: MongoDB
- Fonts: Outfit (headings), Manrope (body), JetBrains Mono (code)

## Prioritized Backlog
### P0 (Done)
- All core sections implemented and tested
- Contact form functional
- Theme toggle working

### P1
- Resume/CV download button
- SEO meta tags for recruiter discoverability
- Google Analytics integration

### P2
- Blog/articles section
- Visitor analytics dashboard
- Animated skill progress bars
- Project detail modals with screenshots
