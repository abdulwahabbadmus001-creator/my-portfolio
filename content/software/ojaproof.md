---
id: "SW-002"
name: "OjaProof"
slug: "ojaproof"
shortDescription: "A mobile-first, offline-capable web application in development for creating, syncing, sharing, and verifying tamper-evident digital transaction receipts. It connects to the OjaFlow FastAPI backend (/api/auth and /api/proof) while remaining a distinct application in the OjaFlow ecosystem."
built: "In active development: offline-first React/TypeScript PWA shell, IndexedDB/Dexie local storage, receipt creation and preview workflows, QR-code verification route, and automated hardcode/i18n audit scripts."
category: "Digital receipts · PWA"
role: "Builder · Developer"
technologies:
  - "React"
  - "TypeScript"
  - "Vite"
  - "Dexie (IndexedDB)"
  - "PWA"
  - "QR Code"
repoUrl: "https://github.com/abdulwahabbadmus001-creator/ojaproof"
liveUrl: ""
status: "in-development"
publishStatus: "published"
featured: true
updatedAt: "2026-12"
year: "2026"
coverImage: ""
screenshots: []
---

## Problem

Traders and buyers often lack verifiable, tamper-evident records of everyday transactions—especially when connectivity is unreliable.

## Approach

Store receipts locally first in IndexedDB, synchronise batches with the OjaFlow backend when online, and provide a public verification flow using signed receipt codes and QR links.

## Technical decisions

Separate frontend PWA connected via relative `/api` proxy rules to the OjaFlow FastAPI backend, strict startup environment validation, and multi-locale JSON scaffolding with English as the current active baseline.

## Implemented in repository

- PWA shell, core UI components, error boundary, and offline status badge
- Dexie/IndexedDB local data layer and batch sync engine client
- Receipt creation, preview/send sheet, history, customers, business profile, reports, settings, and public verify screens in the repository
- Automated audit scripts for hardcoded strings, i18n keys, redirects, and SEO assets

## Still in progress / planned

- Verified public production deployment (no live URL published yet)
- Completed translations beyond English fallback namespaces (`pcm`, `yo`, `ha`, `ig`)
- Full end-to-end production QA and completion of open checklist items

## Current status

Currently in development with no verified public deployment URL yet.
