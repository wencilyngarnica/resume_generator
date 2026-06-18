
command in terminal _ npm run dev 
you see address
# ApexResume 🌟

ApexResume is a premium, fully-interactive, client-side Resume Generator web application. It features a modern split-pane design that lets you edit your personal credentials, experience, education, projects, and skills in real-time, customize typography and layout elements, and export high-fidelity PDFs optimized for A4/Letter print grids.

## ✨ Features

- **⚡ Real-time Live Preview**: Watch your resume update instantly on the side pane as you type in the editor form.
- **🎨 3 Premium Design Templates**:
  - *Modern Minimalist*: Structured typographic grid with customized accent borders.
  - *Creative Sidebar*: Sleek split-column layout with a styled personal panel and dark/light contrast.
  - *Executive Elegant*: Classic centered header styling utilizing sophisticated serif typography.
- **🖼️ Profile Image Manager**:
  - Upload custom image files directly from local disk (saves as base64 in local cache).
  - Select from a template gallery of curated professional avatars.
  - Hover-to-remove capability.
- **⚙️ Advanced Customization controls**:
  - Dynamic theme pickers (Accent color, text color, page background).
  - Font family select (Inter, Outfit, Playfair Display).
  - Spacing density configuration (Compact, Standard, Spacious) and base font resizing.
  - **Dynamic Module Ordering**: Reorder resume sections (e.g. shift Projects above Education) using quick arrow controllers.
- **📂 JSON Import/Export**: Save your progress by exporting your resume state as a lightweight `.json` file, and restore it later.
- **💾 Local Storage Cache**: Automatically caches inputs so you never lose your draft when reloading the browser tab.
- **🖨️ Print-to-PDF Optimized**: Built-in stylesheet tailored for `@media print` that hides editor toolbars, margins, and scrolls to render a clean, standard A4 document directly in your browser's print engine (Ctrl+P / Command+P).

## 🚀 Tech Stack

- **Core**: Vanilla HTML5, native JavaScript (ES6+ Modules)
- **Styling**: CSS Custom Properties (Variables), Flexbox, CSS Grid, Media Queries
- **Development Tooling**: Vite (Dev server)
- **Design Assets**: Lucide Icons CDN, Google Fonts

## 🛠️ Setup & Running Locally

Ensure you have [Node.js](https://nodejs.org/) installed, then follow these commands:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to: **[http://localhost:5173](http://localhost:5173)**

3. **Build Production Assets** (Optional):
   ```bash
   npm run build
   ```

## 📁 Project Structure

```text
├── index.html       # Application structure & HTML editor nodes
├── style.css        # Theme variables, layouts, template schemas & print queries
├── app.js           # Reactive state binder, image uploads, reordering & JSON hooks
├── package.json     # Node dev dependencies & package scripts
└── README.md        # Documentation
```

## 📄 License
This project is open-source and free for personal and professional development.
