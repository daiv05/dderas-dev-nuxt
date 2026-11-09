# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers and tech leads evaluating David Deras for AI/LLM engineering roles. Remote/international companies (US, LATAM, Europe) and local companies in El Salvador and Central America carry equal weight, so English and Spanish are first-class audiences. They arrive from LinkedIn, the CV or a direct link, scan for evidence in minutes, and decide whether to reach out.

## Product Purpose

Personal portfolio and technical blog of David Deras, Software Engineer (Full Stack & AI). It exists to get him hired in AI/LLM roles: AI agents, LLM and RAG systems, applied machine learning, and the full-stack platforms that run them. Success means a qualified visitor understands what he builds, trusts the evidence, and uses the contact button.

## Positioning

The home page is built from his own work: an interactive 3D embedding space of the site's content, generated with sentence-transformers and UMAP, with a live similarity query over it. The portfolio demonstrates the retrieval and embedding skills it claims instead of only listing them.

## Operating Context

- Visitors usually come from LinkedIn or the CV (EN: "David-Deras-Resume-Software-Engineer-AI-EN", ES: "David-Deras-CV-Ingeniero-de-Software-IA-ES"); the portfolio must stay consistent with both.
- Bilingual site: English at the root, Spanish under `/es`; content must be equivalent in both languages.
- Statically prerendered and served as a static site.
- Professional profile: works at the Secretaría de Innovación (government innovation office), building agent harnesses, retrieval pipelines and full-stack platforms for public-sector services; Machine Learning specialization in progress; Computer Systems Engineering expected 2027; English level A2.

## Capabilities and Constraints

- Sections: hero with embedding space and query console, what he builds (clusters: agents, RAG, ML, full stack), selected work with case-study pages, experience, writing (blog), contact. Plus `/resources`.
- Contact is a single contact button with email, GitHub and LinkedIn. No CV download.
- Never name DTIC or MINSAL, and never present any institution as a client.
- Projects from work are confidential by default and are described without their names. A project may be named only after David explicitly authorizes it.
- Authorized project names: DoctorMaiz, ReportFIA, Vynta, dderas.dev, MusyCharts, Carmencita ERP, Family Friendly (ff-app).
- No personal data beyond email, GitHub and LinkedIn.
- The embedding space is regenerated offline (`scripts/`) whenever site text changes.

## Brand Commitments

- Name: David Deras. Site and blog brand: DDeras. Domain: deras.dev.
- Voice: first person, concrete, evidence-first; honest metrics reported next to their caveats (for example DoctorMaiz's out-of-source score alongside the headline score).
- Visual direction (chosen 2026-11-07 over bolder directions): the category standard for a modern engineer portfolio, executed at full craft. Quality bar: leerob.com, its simplicity kept but slightly richer. Avoid the editorial look (serif with italics, tracked mono labels, numbered hairline sections) and templated copy.

## Evidence on Hand

- DoctorMaiz: 0.947 macro-F1, 97.9% accuracy on 5,015 test images, 3.56 MB int8 TFLite, ~60 ms offline on Android; 0.60 macro-F1 on unseen sources; corpus of 33,438 images from 8 sources (`app/data/projects.ts`).
- ReportFIA: PWA serving 6,000+ students and 200+ staff at FIA-UES; repo github.com/daiv05/reportes-ues.
- Vynta: published desktop app.
- Blog: Machine Learning series and Vue/Vite articles in `content/{en,es}/blog/`.
- No testimonials, client logos, press or employer endorsements exist; do not invent them.

## Product Principles

1. Show, don't claim: every capability shown is backed by a working artifact, metric or article.
2. Honesty over hype: report real numbers with their limits.
3. Confidentiality first: unnamed by default, named only with explicit permission.
4. Two audiences, one truth: English and Spanish carry the same content and weight.
5. Fast to evaluate: a recruiter gets the profile, the proof and the contact path within the first minutes.

## Accessibility & Inclusion

Respect reduced-motion and low-power devices: the 3D layer has a static fallback and pauses when not visible. Keep text readable over the 3D layer in both light and dark themes.
