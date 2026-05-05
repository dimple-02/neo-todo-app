<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=00f3ff&height=200&section=header&text=NeonTask&fontSize=60&fontColor=ffffff&animation=twinkling&desc=A%203D%20Futuristic%20To-Do%20Experience&descAlignY=70&descAlign=50" alt="NeonTask Header" />
</div>

<div align="center">

[![React](https://img.shields.io/badge/React-19.2-00f3ff?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-b026ff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-Fiber-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.3-ff007f?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

*Elevate your productivity with an immersive, cyberpunk-inspired task management experience.*

[Features](#-features) • [Installation](#-installation) • [Customization](#-customization)

</div>

<br/>

## 🌌 The Vision

**NeonTask** isn't just another to-do list. It is designed to feel like an interface pulled straight out of a sci-fi movie. By combining **React Three Fiber** for a true spatial 3D background with **Framer Motion** for liquid-smooth UI interactions, it offers a visually breathtaking way to track your daily goals.

<br/>

## ✨ Features

> **Immersive 3D Environment**  
> Slowly rotating, wireframe geometric objects (icosahedrons, octahedrons) float seamlessly behind your tasks, providing genuine depth and parallax effects.

> **Glassmorphism UI**  
> Stunning frosted glass panels with dynamic light refraction, backdrop blurring, and sleek neon borders.

> **Fluid Animations**  
> Every interaction feels alive. Silky smooth transitions, layout changes, and hover effects power the entire experience using `AnimatePresence`.

> **Neon Priority Labeling**  
> Classify your tasks with vibrant, glowing indicators:
> - 🟢 **Low** (Neon Green)
> - 🟡 **Medium** (Neon Yellow)
> - 💖 **High** (Neon Pink)

> **Persistent Local Storage**  
> Your tasks are never lost. Everything saves automatically and instantly to your browser's local storage.

<br/>

## 🚀 Installation & Setup

Ready to enter the neon realm? Follow these steps:

```bash
# 1. Navigate to the directory
cd to-do-app

# 2. Install all dependencies
npm install

# 3. Ignite the development server
npm run dev
```

> **Note**: Once running, open [http://localhost:5173/](http://localhost:5173/) in your browser to experience the app.

<br/>

## 🎨 Customization

NeonTask is built with **Tailwind CSS v4**. You can instantly change the entire vibe of the app by tweaking the CSS variables.

Open `src/index.css` and find the `@theme` block:

```css
@theme {
  --color-neon-cyan: #00f3ff;
  --color-neon-purple: #b026ff;
  --color-neon-pink: #ff007f;
  --color-neon-green: #00ff66;
  --color-neon-yellow: #ffea00;
  
  /* Change these values to create your own aesthetic! */
}
```

<br/>

<div align="center">
  <p><i>Crafted with ❤️ and glowing pixels.</i></p>
  <img src="https://capsule-render.vercel.app/api?type=waving&color=b026ff&height=100&section=footer" width="100%" />
</div>
