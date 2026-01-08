# HairstylePredict

**Will this hairstyle actually suit you?**

HairstylePredict is an AI-powered web app that predicts how well a chosen hairstyle will suit a Nigerian woman *before* she installs it. It helps women make confident hair decisions by predicting style suitability, maintenance burden, lifestyle alignment, and likelihood of regret.

**Live Demo:** [https://hairstylepredict.vercel.app](https://hairstylepredict.vercel.app)

---

## Screenshots

<p align="center">
  <img src="screenshots/01-welcome.png" alt="Welcome Screen" width="250" />
  <img src="screenshots/02-form-hairstyle.png" alt="Style Selection" width="250" />
  <img src="screenshots/03-results.png" alt="Results" width="250" />
</p>

*Featuring photos of Black women throughout the app experience.*

---

## What It Does

HairstylePredict acts like a smart, honest friend — not judgemental, not preachy, not gimmicky. It provides:

- **Style Suitability Score** — A percentage range with labels (Great Fit / Good Fit / Mixed Fit / High Maintenance Risk)
- **Why This Style Works** — 1-2 affirming reasons based on your inputs
- **What to Watch Out For** — Realistic challenges or risks
- **Style Adjustment Tips** — Actionable tweaks to improve outcomes
- **Confidence Note** — Reassurance that personal preference matters

---

## How It Works

Users answer 6 quick questions:

| Question | Options |
|----------|---------|
| **Hairstyle** | Knotless braids, Box braids, Frontal/Closure, Glueless wig, Silk press, Twists/Locs, Cornrows |
| **Face Shape** | Oval, Round, Square, Heart, Not sure |
| **Forehead** | Small, Medium, Prominent, Not sure |
| **Lifestyle** | Very busy, Office/structured, Mostly indoors, Active/gym |
| **Attention Comfort** | Subtle, Balanced, Neutral, Bold |
| **Maintenance Tolerance** | Low, Medium, High |

The prediction engine then calculates compatibility based on:
- Visual balance principles (face shape vs hairstyle)
- Lifestyle compatibility
- Maintenance realism
- Nigerian climate and social context
- Common regret patterns observed in hair decisions

---

## Tech Stack

- **React 19** — UI framework
- **Vite** — Build tool
- **Tailwind CSS 4** — Styling
- **Custom Rule Engine** — Deterministic AI logic (no API dependencies)

---

## Getting Started

### Prerequisites
- Node.js 18+ installed

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/hairstylepredict.git
cd hairstylepredict

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder ready for deployment to any static host.

---

## Project Structure

```
hairstylepredict/
├── src/
│   ├── components/
│   │   ├── WelcomeScreen.jsx    # Landing page
│   │   ├── StyleForm.jsx        # 6-question form
│   │   └── Results.jsx          # Prediction display
│   ├── predictionEngine.js      # Rule-based scoring logic
│   ├── App.jsx                  # Main app
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind + custom styles
├── screenshots/                 # App screenshots
├── index.html
├── vite.config.js
└── package.json
```

---

## Target Audience

**Primary:**
- Nigerian women (18–45)
- Natural, relaxed, or protective-style wearers
- Budget- and time-conscious
- Emotionally intelligent, practical

**Secondary:**
- African women globally who relate to Nigerian hair culture

---

## Design Principles

- **Warm** — Supportive, not clinical
- **Honest** — Realistic predictions, not hype
- **Non-judgemental** — No shaming language
- **Nigerian-context aware** — Climate, culture, and lifestyle considerations
- **Empowering** — Builds confidence, doesn't create anxiety

---

## What This App Is NOT

- Not a medical or dermatological app
- Not a hair growth predictor
- Not deterministic — personal preference always matters
- Not a replacement for professional stylist consultation

---

## Photo Disclaimer

All photos used in this application are stock images sourced from [Unsplash](https://unsplash.com) and are used for **illustration purposes only**. These images:

- Do not represent actual users of HairstylePredict
- Do not imply endorsement by the individuals pictured
- Are used under the Unsplash license for demonstrative purposes

If you are a photographer or subject featured in any image and would like it removed, please open an issue or contact us.

---

## Deployment

The app is deployed on Vercel's free tier:
- Automatic HTTPS
- Global CDN
- Zero configuration needed

To deploy your own instance:

```bash
npm install -g vercel
vercel login
vercel deploy --prod
```

---

## License

MIT

---

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new hairstyles to add
- Improve the prediction algorithm
- Enhance the UI/UX

---

<p align="center">
  <strong>Made with care for every crown.</strong>
</p>
