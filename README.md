# 🌸 Dopamine Menu – Mindful Web App

A beautifully designed **React + Tailwind** web app that replaces doomscrolling with mindfulness.  
This app welcomes users with a mindful splash screen and then opens a **“Dopamine Menu”** — a list of fun, calming, and personalized mood-boosting activities.

You can even **add your own activities**, and they’ll be saved automatically using **localStorage** 💾

---

## ✨ Features

### 🧘 Mindful Splash Screen
> “Let’s replace doomscrolling with something mindful.”  
A short intro screen that encourages users to pause and do something positive before diving in.

### 🍓 Dopamine Menu
- Organized by categories: *Starters, Sides, Mains, Desserts,* and *Specials*.
- Each category has uplifting, simple activities.
- Click any activity to copy it to your clipboard for easy reminders.

### 🎲 Random Activity Generator
- Click the dice button to pick a random dopamine activity instantly.

### 📝 My Activities (Custom Section)
- Add your own emoji + activity (e.g., ☕ Make coffee and journal).
- Your custom list is stored locally in your browser.
- Edit and delete items freely — data is persistent via `localStorage`.

### 💾 LocalStorage Integration
- Remembers:
  - If the user has already seen the splash screen.
  - Custom user-created activities.

### 💡 Responsive Design
- Fully responsive for desktop, tablet, and mobile screens.
- Clean pastel dopamine-inspired UI (soft gradients + rounded cards).

---

## 🧩 Tech Stack

- **React 18** – UI library  
- **Vite** – Fast development and bundling  
- **Tailwind CSS** – Modern utility-first styling  
- **localStorage API** – Persistent user data storage  

---

## 🚀 Getting Started

### 1️⃣ Clone or Download the Project
If you downloaded the ZIP, extract it and open the folder in your terminal.

```bash
cd dopamine-menu-app
npm install
npm run dev

