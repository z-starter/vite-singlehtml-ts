# vite-singlehtml-ts

A minimal, fast, and modern starter template for building **single-file HTML** web applications using [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/), and [SCSS](https://sass-lang.com/).

This starter kit provides a clean foundation with essential tooling, testing, and best practices pre-configured. As a practical demonstration, it includes a **GPU-accelerated image processing demo** using [GPU.js](https://gpu.rocks/) to convert color images to grayscale directly in the browser.

---

## ✨ Features

- ⚡️ **Lightning Fast**: Powered by Vite and compiled with SWC (`@o.z/vite-plugin-swc`).
- 📦 **Single File Output**: Bundles everything (HTML, CSS, JS) into a single `.html` file using `vite-plugin-singlefile`, perfect for portable demos or embedded widgets.
- 🧪 **Robust Testing**: Pre-configured with [Vitest](https://vitest.dev/), `jsdom`, and `@testing-library/dom`.
- 📝 **Documentation Ready**: Auto-generated documentation setup with [TypeDoc](https://typedoc.org/).
- 🎨 **GPU.js Demo**: Includes a working example that reads an uploaded image, processes its pixels on the GPU, and renders a grayscale version in real-time.
- 🛠️ **Modern Tooling**: Yarn 4 (Plug'n'Play/Node-modules linker), Prettier, and strict TypeScript configuration.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Yarn](https://yarnpkg.com/) (v4.18.0+)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/z-starter/vite-singlehtml-ts.git
   cd vite-singlehtml-ts
   ```

2. Install dependencies:

   ```bash
   yarn install
   ```

3. Start the development server:

   ```bash
   yarn dev
   ```

   Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

---

## 🖼️ About the GPU.js Demo

The starter includes a practical example in `src/main.ts` that demonstrates GPU-accelerated computation:

1. The user uploads an image via the file input.
2. The image is drawn to an HTML5 `<canvas>` to extract raw RGBA pixel data.
3. A **GPU.js kernel** processes the pixel array in parallel, applying the standard grayscale conversion formula:  
   `Gray = 0.299*R + 0.587*G + 0.114*B`
4. The processed graphical output is rendered directly to a second `<canvas>`.

This showcases how easily WebGPU/WebGL computations can be integrated into a lightweight, single-file Vite application.
