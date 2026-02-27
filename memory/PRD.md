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
- **Hero**: Name, subtitle, value statement, CTA buttons, profile photo with grayscale hover effect
- **About**: Bio paragraph + 26 skill chips organized in 5 categories with icons
- **Experience**: Timeline layout with 5 role cards (Student Consultant, Co-op, Awaji, COLT, Student Tech Coordinator)
- **Projects**: 5 project cards with interactive filter buttons (All, ML & Quant, Insurance & Risk, Data Engineering, Fraud Analytics), GitHub links, impact highlights
- **Education**: 2 cards (MSc Westminster Distinction, BE VTU First Class)
- **Awards**: 4 award cards + 4 certification cards
- **Contact**: Form with name/email/message → MongoDB via POST /api/contact, success/error states
- **Footer**: Copyright, LinkedIn, GitHub, Email social links
- **Backend**: FastAPI with /api/contact (POST + GET), MongoDB storage
- **Google Apps Script**: Provided in GOOGLE_APPS_SCRIPT.md for optional Sheets integration
- **Testing**: 100% pass rate (18/18 tests - backend + frontend)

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
