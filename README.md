# 🐱 Cat Fact Generator

Eine moderne Next.js 15.5 Webanwendung, die zufällige Katzenfakten von der Cat Facts API abruft und anzeigt.

## ✨ Features

- **Modern Next.js 15.5** mit App Router
- **TypeScript** für Typsicherheit
- **Tailwind CSS** für responsives Design
- **Performance-optimiert** für alle Geräte
- **DSGVO-konform** und barrierefrei
- **Dark/Light Mode** Support
- **Smooth Animationen** und Übergänge

## 🚀 Quick Start

### Voraussetzungen

- Node.js 18+ 
- pnpm (empfohlen)

### Installation

```bash
# Dependencies installieren
pnpm install

# Development Server starten
pnpm dev
```

Die Anwendung ist dann unter [http://localhost:3000](http://localhost:3000) verfügbar.

## 📁 Projektstruktur

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css     # Globale Styles
│   ├── layout.tsx      # Root Layout
│   └── page.tsx        # Homepage
├── components/         # React Komponenten
│   ├── CatFactCard.tsx
│   ├── GenerateButton.tsx
│   └── ErrorMessage.tsx
└── lib/                # Utilities & API
    └── api.ts          # Cat Facts API Client
```

## 🛠 Scripts

```bash
pnpm dev      # Development Server
pnpm build    # Production Build
pnpm start    # Production Server
pnpm lint     # ESLint Check
```

## 🌐 API

Die Anwendung nutzt die [Cat Facts API](https://cat-fact.herokuapp.com/facts/random) für zufällige Katzenfakten.

## 📱 Responsive Design

- Mobile-first Ansatz
- Optimiert für alle Bildschirmgrößen
- Touch-friendly Interaktionen
- Barrierefreie Navigation

## ⚡ Performance

- Optimierte Bundle-Größe
- Lazy Loading
- Image Optimization
- Caching-Strategien

## 🔒 Datenschutz & Rechtliches

- DSGVO-konforme Implementierung
- Keine Cookies ohne Zustimmung
- Transparente Datennutzung
- Barrierefreiheit nach WCAG 2.1

## 🚀 Deployment

Die Anwendung kann auf verschiedenen Plattformen deployed werden:

- **Vercel** (empfohlen für Next.js)
- **Netlify**
- **Docker** (siehe docker-compose.yml)

## 📄 Lizenz

MIT License - siehe LICENSE Datei für Details.