# 🎂 2luv 3D Personalized Birthday Web Application

> **An Ethereal Cyber-Luxury 3D Birthday Portal** featuring WebGL interactive 3D birthday cake stages, 2luv wax-sealed unfolding envelopes, washi-tape scrapbook walls, Web Audio API mic blow detection, and printable physical QR gift cards.

---

## ✨ Features

- **💌 2luv Wax-Sealed Envelope**: Tap the wax seal stamp to break the seal with particle sparkles, flip open the envelope flap, and unfold a handwritten letter with `Caveat` font styling.
- **📸 Washi-Tape Polaroid Scrapbook**: Photo wall featuring translucent pastel washi-tape stickers, handwritten date tags, and lightbox inspection.
- **🎂 WebGL 3D Birthday Cake Stage**: Procedural 3D cake with lit candles, particle fireworks, and **Web Audio API Microphone Blow Detection**.
- **📁 Native Device Photo Uploader**: Pick image files directly from your computer or phone gallery (`<input type="file" />`) with instant Base64 Data URL encoding.
- **💌 Unlimited Letter Content Length**: Expressive letters with unlimited text length and smooth custom scrollbars.
- **🖨️ Printable Physical QR Gift Card Generator**: Generates SVG QR codes (`qrcode.react`) embedded in a styled physical card mockup ready for printing (`window.print()`).
- **🗜️ Zero-Backend URL Hash Payload Persistence**: Lossless LZ-String compression (`lz-string`) stores all card data inside the shareable URL hash (`#card=...`).

---

## 🛠️ Technology Stack

- **Core**: React 19, TypeScript, Vite
- **3D / WebGL**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Animation**: Framer Motion, Canvas Confetti
- **QR & Compression**: `qrcode.react`, `lz-string`
- **Icons & Styling**: Lucide React, Tailwind CSS

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) installed.

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/bday.git
cd bday

# Install dependencies
npm install

# Start the local development server
npm run dev
```

The application will be available at `http://localhost:5173` (or next available port).

### Building for Production

```bash
npm run build
```

The output bundle will be compiled into the `dist/` directory, ready to deploy to Vercel, Netlify, or GitHub Pages.

---

## 📄 License

This project is licensed under the MIT License.
