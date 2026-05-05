<div align="center">
  <h1>🌌 NeonTask</h1>
  <p><b>A visually stunning, cyberpunk-inspired task management application featuring true 3D spatial depth, immersive glassmorphism, and dynamic neon glows.</b></p>
</div>

<br />

## ✨ Features

- **Immersive 3D Background**: Built with React Three Fiber, featuring floating, slowly rotating geometric shapes to create an authentic sense of spatial depth.
- **Glassmorphism UI**: Beautiful frosted glass panels with dynamic light refraction and neon borders.
- **Fluid Animations**: Silky smooth transitions, layout changes, and hover effects powered by Framer Motion.
- **Priority Labeling**: Classify your tasks with vibrant, color-coded neon indicators (Low: Green, Medium: Yellow, High: Pink).
- **Persistent Storage**: Never lose your tasks; everything is saved locally via browser `localStorage`.
- **Responsive Design**: Looks great on desktop and mobile.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Engine**: [Three.js](https://threejs.org/) & [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these steps to run the application locally:

1. **Navigate to the project directory**:
   ```bash
   cd to-do-app
   ```

2. **Install the dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Open [http://localhost:5173/](http://localhost:5173/) in your favorite browser.

## 🎨 Customizing the Theme

You can easily adjust the neon colors and themes! Just open `src/index.css` and tweak the variables under the `@theme` directive:

```css
@theme {
  --color-neon-cyan: #00f3ff;
  --color-neon-purple: #b026ff;
  --color-neon-pink: #ff007f;
  /* Add your own colors! */
}
```

---
<div align="center">
  <p><i>Built with ❤️ and glowing pixels.</i></p>
</div>
