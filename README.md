# 🌅 Sundown Studio Clone

<p align="center">
  <img src="./assets/Sundown%20logo.svg" alt="Sundown Studio Logo" width="280"/>
</p>

<p align="center">
  <strong>A modern, animation-rich frontend recreation of the award-winning Sundown Studio website.</strong>
</p>

<p align="center">
  <a href="https://github.com/VanshPahwaa/sundown-clone/stargazers"><img src="https://img.shields.io/github/stars/VanshPahwaa/sundown-clone?style=for-the-badge&color=fe330a" alt="Stars Badge"/></a>
  <a href="https://github.com/VanshPahwaa/sundown-clone/network/members"><img src="https://img.shields.io/github/forks/VanshPahwaa/sundown-clone?style=for-the-badge&color=fe330a" alt="Forks Badge"/></a>
  <a href="https://github.com/VanshPahwaa/sundown-clone/issues"><img src="https://img.shields.io/github/issues/VanshPahwaa/sundown-clone?style=for-the-badge&color=fe330a" alt="Issues Badge"/></a>
  <a href="https://github.com/VanshPahwaa/sundown-clone"><img src="https://img.shields.io/badge/Made%20With-Love%20%26%20Code-orange?style=for-the-badge" alt="Made With Love"/></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Locomotive_Scroll-3.5.4-black?style=flat-square" alt="Locomotive Scroll"/>
  <img src="https://img.shields.io/badge/Swiper.js-11-6332F6?style=flat-square&logo=swiper&logoColor=white" alt="Swiper.js"/>
</p>

---

## 📖 Overview

**Sundown Studio Clone** is an interactive, pixel-perfect frontend replica of the digital design studio [Sundown](https://www.sundown-studio.com/). 

Built with pure vanilla web technologies combined with powerful animation and gesture libraries, this project captures the agency's signature brutalist aesthetic, fluid interactions, dynamic project previews, and immersive visual storytelling.

---

## ✨ Key Features

- **🚀 Ultra-Smooth Inertia Scrolling:** Powered by **Locomotive Scroll** for seamless momentum scrolling and fluid page navigation.
- **🖼️ Interactive Dynamic Project Showcase:** Moving your cursor over project items dynamically triggers a floating, image-following preview container with custom visuals.
- **🔁 Infinite Continuous Marquee:** Eye-catching looping marquee animation cycling brand pillars (*Environments*, *Content*, *Experiences*) with glowing indicators.
- **✨ Ambient Mesh & Gradient Glows:** Dynamic morphing CSS gradient animations creating glowing organic backdrops behind hero elements.
- **📱 Swiper.js Client Carousel:** Smooth, touch-enabled horizontal testimonial and client partnership slider (featuring Nike collaborations).
- **🔘 Liquid Fill Interactive Buttons:** Custom navigation buttons with magnetic upward-filling hover transitions.
- **📱 Responsive Drawer Navigation:** Fully animated slide-down navigation drawer optimized for mobile and tablet viewports.
- **🎬 Integrated Video Backdrop:** Auto-playing, muted looping media showcases with clean rounded aesthetics.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure and media embeds |
| **Vanilla CSS3** | Custom keyframe animations, fluid typography, flexbox/grid layouts |
| **JavaScript (ES6+)** | Dynamic DOM manipulation, hover tracking, interactive state toggles |
| **Locomotive Scroll** | Smooth inertial scroll engine |
| **Swiper.js** | Touch-friendly swiper slider with pagination |

---

## 📂 Project Structure

```bash
sundown-clone/
├── assets/
│   ├── brandimage.webp         # Studio brand visuals
│   ├── comp video.mp4          # Hero showcase reel
│   ├── NikeLogo.svg            # Partner & client vector badge
│   └── Sundown logo.svg        # Official brand vector logo
├── style/
│   ├── style.css               # Main desktop styling, animations & keyframes
│   └── stylemedia.css          # Responsive breakpoints (mobile & tablet)
├── index.html                  # Core markup & CDN integration
├── script.js                   # Locomotive, Swiper & custom hover scripts
├── .gitignore
└── README.md
```

---

## ⚡ Interactive Highlights

### 1. Dynamic Hover Project Preview
Hovering over any project element dynamically updates the `#scr` fixed preview canvas with that project's specific imagery (`data-image` attribute):
```javascript
let a = document.querySelectorAll(".elem");
let fixedimage = document.querySelector("#scr");

a.forEach(function (element) {
  element.addEventListener("mouseenter", function () {
    let image = element.getAttribute("data-image");
    fixedimage.style.backgroundImage = `url(${image})`;
  });
});
```

### 2. Smooth Scrolling Integration
```javascript
const scroll = new LocomotiveScroll({
  el: document.querySelector('#main'),
  smooth: true
});
```

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine:

### 1. Clone the Repository
```bash
git clone https://github.com/VanshPahwaa/sundown-clone.git
```

### 2. Navigate to the Directory
```bash
cd sundown-clone
```

### 3. Open in Browser
Because this project uses vanilla HTML, CSS, and JS, no heavy build setup or package manager is required!

- **Option A (VS Code Live Server):** Right-click `index.html` and select **"Open with Live Server"**.
- **Option B (Python Simple HTTP Server):**
  ```bash
  python -m http.server 5500
  ```
  Then open `http://localhost:5500` in your browser.
- **Option C (Direct File):** Double click `index.html` to open it directly in any modern browser.

---

## 📱 Responsive Support

The site is built with adaptive styling and custom breakpoints:
- 💻 **Desktop & Large Displays:** Full Locomotive smooth scrolling experience with dynamic preview cursor canvas.
- 📱 **Mobile & Tablets:** Touch-friendly slider, optimized typography, and responsive slide-down menu.

---

## 🌟 Acknowledgements

- Original design and creative inspiration: [Sundown Studio](https://www.sundown-studio.com/)
- Smooth scrolling library: [Locomotive Scroll](https://github.com/locomotivemtl/locomotive-scroll)
- Slider component: [Swiper.js](https://swiperjs.com/)

---

## 👤 Author

**Vansh Pahwa**
- GitHub: [@VanshPahwaa](https://github.com/VanshPahwaa)

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/VanshPahwaa">Vansh Pahwa</a>
</p>