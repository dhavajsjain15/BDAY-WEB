# 📜 Prompt Blueprints & Specifications (PROMPTS.md)

This file contains the complete prompt engineering blueprints used to construct the **3D Personalized Birthday Web Application**.

---

## 🎨 1. Cyber-Luxury Visual Design System Prompt

```markdown
Act as an elite UI/UX Designer and Creative Frontend Engineer (Awwwards / FWA standard).

Design Language & Aesthetic:
- Theme: "Ethereal Cyber-Luxury" / Modern Spatial Glassmorphism.
- Color Palette:
  - Background: Deep Obsidian / Cosmic Void (#0B0D13 with radial mesh gradient glow #1A102F).
  - Accents: Electric Rose (#FF2E93), Aurora Violet (#7B2CBF), and Warm Champagne Gold (#FFEAA7).
  - Text: Frost White (#F8F9FA) for headings, Muted Platinum (#A0A5B5) for body/meta.
- Glassmorphism Spec: Ultra-clean frosted glass surfaces (backdrop-filter: blur(20px), background: rgba(255, 255, 255, 0.05), border: 1px solid rgba(255, 255, 255, 0.12), shadow: 0 20px 50px rgba(0, 0, 0, 0.6)).
- Typography: Modern variable sans-serif (Plus Jakarta Sans) paired with display font (Syne) and handwritten display font (Caveat).
```

---

## 💌 2. 2luv Wax-Sealed Envelope & Washi-Tape Scrapbook Prompt

```markdown
Refactor my React Three Fiber birthday project to match the 2luv aesthetic (interactive gift envelope + washi-tape scrapbook + physical QR card generator).

Core Features Required:
1. 2luv Wax-Sealed Envelope Interaction:
   - A 3D/Framer-Motion interactive envelope with a custom wax seal stamp icon.
   - On tap: the wax seal breaks with particle sparkles, the flap flips open, and a letter unfolds smoothly onto the screen with handwriting font styling (Caveat).

2. Washi-Tape Polaroid Scrapbook:
   - Vertical/horizontal scroll stack with realistic polaroid styling.
   - Each photo must have translucent pastel washi tape stickers at the corners, date tags, and editable captions.
   - Tap-to-zoom lightbox modal for full-resolution inspection.

3. Printable QR Gift Card Generator:
   - Integrated using qrcode.react (QRCodeSVG).
   - Generates a styled physical card mockup ("A Special Birthday Delivery for [Recipient] from [Sender]") with embedded dynamic URL.
   - Includes a "Print / Save as PDF" button (window.print()).

4. Zero-Backend Data Persistence:
   - Compress all form inputs (photos, letters, names, relationship) using lz-string into the URL Hash (#card=...).
   - Mobile-first responsive styling locked to 100dvh with glassmorphism UI.
```

---

## 🎙️ 3. Web Audio API Candle Blowout Prompt

```markdown
Build a Web Audio API microphone blow detector:
- Request audio permission via navigator.mediaDevices.getUserMedia({ audio: true }).
- Connect stream to AudioContext AnalyserNode with fftSize = 256.
- Calculate frequency bin volume threshold (> 70 energy) to extinguish 3D candles and trigger particle fireworks!
```
