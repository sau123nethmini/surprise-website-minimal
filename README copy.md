# ♡ Surprise Website: minimal edition

A minimal, animated **surprise website** for birthdays, anniversaries and other special days.
It's clean like a paper card and full of small moments: hold a heart to open it, drag photos around,
play your song on a record, unwrap a gift, read a letter that appears word by word and scratch off love coupons.

![Surprise website screens](screenshots/preview.jpg)

🔗 **Live demo:** https://YOUR-USERNAME.github.io/surprise-website/

---

## ✨ The journey
| # | Chapter | What happens |
|---|---|---|
| 01 | **Hello** | "Happy Birthday" letters float in. **Press and hold** the heart until the ring fills to open |
| 02 | **Where it began** | Polaroids drop in and you can **drag them around** the page |
| 03 | **For you** | Tap the record sleeve: the vinyl slides out, spins and plays **your song** |
| 04 | **A gift** | A line-drawn gift box. Tap it, the lid flies off and a cake **draws itself**. Tap the flame to blow it out |
| 05 | **A letter** | The envelope opens and the letter appears **word by word** |
| 06 | **Our memories** | Three tabs: **swipe** through photo cards · **reasons** one by one · **scratch-off** love coupons |
| 07 | **The end** | "Happy birthday, Amaya" with fireworks and a *start again* button |

### Small details
- Circle **reveal transitions** that open from where you click
- A **custom cursor** and tiny hearts on every click (desktop)
- **Line drawings** that animate stroke by stroke
- Floating photos that follow the mouse a little
- Progress dots, a chapter label and a sound on/off button
- Works with touch, including swipe, drag and scratch on phones
- Respects "reduce motion" settings

## ✏️ Make it your own
Edit only the **`CONFIG`** block at the top of [`script.js`](script.js):

```js
const CONFIG = {
  name: "Amaya",
  from: "Kavin",
  titleTop: "Happy",
  titleBottom: "Birthday",      // Anniversary, Graduation…
  song: "music/our-song.mp3",
  letter: "Happy birthday to the person who…",
  reasons: ["your smile", "the way you make me laugh", …],
  coupons: [{ title: "one free hug", note: "valid forever" }, …],
  photos: [{ src: "images/photo-1.jpg", caption: "the day we met" }, …]
};
```

1. **Photos:** replace the 5 images in `images/`. Square images look best, and white-background illustrations blend in perfectly.
2. **Song:** add an MP3 to `music/` called `our-song.mp3`. It plays when the record is tapped.
3. **Colours:** change `--accent` (the red) and `--paper` at the top of `style.css`.

## 🛠 Built with
HTML5 · CSS3 (clip-path, keyframes, SVG stroke animation) · Vanilla JavaScript (Pointer Events, Canvas) · Google Fonts: Instrument Serif, DM Mono, DM Sans, Homemade Apple

## 📁 Project structure
```
surprise-website/
├── index.html      # all 7 chapters
├── style.css       # minimal design & animations
├── script.js       # CONFIG + interactions
├── images/         # your photos
├── music/          # your song
└── screenshots/
```

## 🚀 Run locally
```bash
git clone https://github.com/YOUR-USERNAME/surprise-website.git
```
Open `index.html` in your browser.

## 📱 Mobile
<img src="screenshots/mobile.jpg" alt="Mobile screens" width="800">

---

### 👩‍💻 Designed & developed by Saumya
IT undergraduate and web developer from Colombo, Sri Lanka.

© 2026 Saumya. All rights reserved.
