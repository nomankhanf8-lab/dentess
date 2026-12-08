# DENTESS DENTAL STUDIO — Website & Hostinger Deployment Guide

A responsive, production-ready luxury dental clinic website built with React, Vite, TypeScript, Tailwind CSS, and Lucide Icons. Designed for fast static deployment on **Hostinger** (`public_html` or Hostinger Git/Web App auto-deploy).

---

## Project Structure

```text
├── public/
│   ├── .htaccess          # Apache SPA routing & caching rules for Hostinger
│   └── favicon.svg        # Custom DENTESS SVG icon
├── src/
│   ├── assets/images/     # Dental clinic & treatment photography
│   ├── components/        # UI sections, modals & SafeImage fallback
│   ├── config/
│   │   └── siteConfig.ts  # Centralized copy, treatments, team, FAQs & WhatsApp number
│   ├── App.tsx            # Root application layout & modal state
│   ├── index.css          # Tailwind CSS v4 tokens & typography
│   └── main.tsx           # Application entry point
├── index.html             # Google Fonts (Cormorant Garamond & DM Sans) + SEO metadata
└── package.json
```

---

## 1. Configure Your Clinic Details & WhatsApp Number

Before building for Hostinger, update your clinic details in `src/config/siteConfig.ts`:

- **WhatsApp Number:** Update `contact.whatsappNumber` (international format without `+` or spaces, e.g. `15550148920`), or set `VITE_WHATSAPP_NUMBER` in a `.env` file before running `npm run build`.
- **Clinic Contact Info:** Update `contact.phone`, `contact.email`, `contact.address`, and `contact.hours`.
- **Team & Testimonials:** Replace the clearly marked sample dentist profiles (`teamSection.members`) and sample patient testimonials (`testimonialsSection.items`) with your verified clinic staff and patient feedback.
- **Legal Notices:** Customize the Privacy Policy and Terms & Conditions text in `src/components/LegalModal.tsx`.

---

## 2. Build the Production Bundle Locally

Ensure Node.js (v18 or newer) is installed, then run:

```bash
npm install
npm run build
```

This creates an optimized static site inside the `dist/` folder (including `index.html`, bundled `assets/`, `favicon.svg`, and `.htaccess`).

You can preview the build locally before uploading:

```bash
npm run preview
```

---

## 3. Deploy to Hostinger

### Option A — Upload `dist/` via Hostinger File Manager (Shared / Static Hosting)

1. Log in to **Hostinger hPanel** and open **Websites → Manage → File Manager**.
2. Open the **`public_html/`** directory (delete any default `default.php` or placeholder `index.html` inside `public_html/` first).
3. Upload **all files and folders inside your local `dist/` folder** (`index.html`, `assets/`, `favicon.svg`, and `.htaccess`) directly into `public_html/` (do not upload the `dist` folder itself as a subfolder).
4. Make sure `public_html/index.html` and `public_html/.htaccess` sit directly in the root of `public_html/`.

### Option B — Deploy via Git / Hostinger Websites Auto-Deploy

If connecting your GitHub repository in Hostinger:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Publish / Output Directory:** `dist`
- **Environment Variable (Optional):** `VITE_WHATSAPP_NUMBER=15550148920`

---

## 4. Enable SSL (HTTPS) & Connect Your Domain

1. In Hostinger **hPanel → Domains**, confirm your domain points to your hosting plan.
2. Open **hPanel → Security → SSL** and install/force **HTTPS** so WhatsApp booking links and modern browser features work securely.
