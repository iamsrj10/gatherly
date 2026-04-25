# Gatherly — Event & Meetup Platform

A modern, full-stack-style Event & Meetup Platform built as a single-page application.
Designed for college students, professionals, and local communities.

## 🚀 Live Demo

Deploy to GitHub Pages in 3 steps — see **Deployment** below.

---

## ✨ Features

**Core**
- 🔍 Discover & search events by category, keyword, location
- 🗓 Create, publish, and manage events with rich details
- ✅ RSVP system — Going / Interested / Not Going (with live attendee count)
- ❤ Save / Bookmark events to your profile
- 💬 Discussion/comment section per event
- 👤 User profile with interests, hosted & saved events

**Advanced**
- 🤖 AI-based event recommendations (shuffled from user interests)
- 🔥 Trending events section with gradient cards
- 📱 WhatsApp share integration
- 📲 QR code event check-in system
- 💬 Live chat drawer with simulated replies
- 🔔 Event reminders toggle
- 🗺 Location map placeholder per event
- 🛠 Admin dashboard — stats, event management, user table
- 🌙 Dark / Light mode toggle
- 📱 PWA-ready (installable, manifest included)

**Design**
- Glassmorphism + soft glow aesthetics
- Clash Display + Plus Jakarta Sans typography
- Fully responsive — mobile-first with bottom nav on small screens
- Smooth hover animations and micro-interactions

---

## 📁 File Structure

```
gatherly/
├── index.html      ← Main HTML (all pages)
├── style.css       ← All styles
├── app.js          ← All JavaScript / app logic
├── manifest.json   ← PWA manifest
└── README.md       ← This file
```

---

## 🌐 Deployment on GitHub Pages

### Step 1 — Create a new GitHub repository

1. Go to [github.com](https://github.com) → **New repository**
2. Name it `gatherly` (or anything you like)
3. Set it to **Public**
4. Click **Create repository**

### Step 2 — Upload the files

**Option A — GitHub Web UI (easiest)**
1. Open your new repository
2. Click **Add file → Upload files**
3. Drag and drop all 4 files: `index.html`, `style.css`, `app.js`, `manifest.json`
4. Click **Commit changes**

**Option B — Git CLI**
```bash
git init
git add .
git commit -m "Initial commit — Gatherly platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gatherly.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. In your repository, go to **Settings → Pages**
2. Under **Source**, select **Deploy from a branch**
3. Choose **main** branch, **/ (root)** folder
4. Click **Save**

Your site will be live at:
```
https://YOUR_USERNAME.github.io/gatherly/
```

(GitHub Pages usually takes 1–2 minutes to deploy.)

---

## 🛠 Customization

### Change the event data
Edit the `EVENTS` array in `app.js` to add your own events.

### Change the color theme
Edit the CSS variables in `:root` in `style.css`:
```css
:root {
  --accent: #7c5cfc;   /* Primary purple */
  --pink:   #fc5c9c;   /* Pink accent */
  --grad:   linear-gradient(135deg, #7c5cfc, #fc5c9c);
}
```

### Add real backend integration
The app is designed as a frontend SPA. To add a real backend:
- Replace the `EVENTS` array with `fetch()` calls to your API
- Use Firebase, Supabase, or any REST API for auth and data
- Replace the `state.savedEvents` Set with localStorage or a database

---

## 📱 Install as PWA

On mobile (Android/iOS):
1. Open the site in Chrome/Safari
2. Tap **Share → Add to Home Screen** (iOS) or the install banner (Android)
3. Gatherly is now installed as an app!

---

## 🧰 Tech Used

| Layer     | Technology                          |
|-----------|-------------------------------------|
| HTML      | Semantic HTML5, single-page app     |
| CSS       | Custom CSS with variables, no framework |
| JS        | Vanilla JavaScript (ES6+)           |
| Fonts     | Clash Display + Plus Jakarta Sans (Google Fonts) |
| PWA       | Web App Manifest                    |
| Hosting   | GitHub Pages (static)               |

---

## 📄 License

MIT — free to use, modify, and deploy.

Built with ❤ using Gatherly design system.
