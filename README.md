# <img src="https://img.shields.io/badge/🖼️-Hello%20IMG!-7c3aed?style=for-the-badge&labelColor=0a0a0f" alt="Hello IMG!" />

### ✨ Client-Side Image Metadata Editor

> Edit your image EXIF metadata — change dates, modify camera info, GPS data, and more — all right in your browser. No uploads, no servers, 100% private.

<br/>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" alt="PRs Welcome" />
  <img src="https://img.shields.io/badge/No_Server-100%25_Client--Side-7c3aed?style=flat-square" alt="Client-Side" />
</p>

---

## 🎯 What is Hello IMG?

**Hello IMG!** is a powerful, privacy-first image metadata editor that runs entirely in your browser. Upload a JPEG image, change dates across all EXIF fields with a single click, or dive deep into editing every metadata tag — then download the modified image. Your images never leave your device.

---

## 🚀 Features

| Feature | Description |
|---|---|
| 📅 **One-Click Date Change** | Update all date-related EXIF fields (DateTimeOriginal, DateTimeDigitized, DateTime, GPSDateStamp) simultaneously |
| 🔧 **Full Metadata Editor** | Browse and edit every EXIF tag — camera info, lens data, GPS coordinates, and more |
| 🖼️ **Live Image Preview** | See your uploaded image with metadata summary, file size, and camera model |
| 📥 **Instant Download** | Download your modified image with all metadata changes baked in |
| 🔒 **100% Private** | Everything runs client-side in your browser. No server, no uploads, no tracking |
| 🎨 **Modern Dark UI** | Glassmorphism design with smooth animations and responsive layout |
| 📱 **Responsive** | Works on desktop, tablet, and mobile |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI framework |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [piexifjs](https://github.com/hMatoba/piexifjs) | EXIF metadata reading & writing |
| [Framer Motion](https://www.framer.com/motion/) | Smooth animations & transitions |
| [Lucide React](https://lucide.dev/) | Beautiful icons |
| [FileSaver.js](https://github.com/eligrey/FileSaver.js/) | Client-side file downloads |

---

## 📦 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm** installed

### Installation

```bash
# Clone the repository
git clone https://github.com/ShadowFull12/hello-img.git

# Navigate to the project
cd hello-img

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready to deploy to any static hosting (Vercel, Netlify, GitHub Pages, etc.)

---

## 📖 How to Use

```
1. 📤 Upload    →  Drag & drop or click to select a JPEG image
2. 📅 Edit Date →  Pick a new date/time and click "Apply Date to All Fields"
3. 🔧 Edit More →  Click "Edit More Metadata" to modify any EXIF field
4. 📥 Download  →  Click "Download Modified Image" to save
```

### Supported Fields

The **Quick Date Change** updates these fields simultaneously:

- `DateTime` (IFD0)
- `DateTimeOriginal` (EXIF)
- `DateTimeDigitized` (EXIF)
- `GPSDateStamp` (GPS)
- `GPSTimeStamp` (GPS)

The **Edit More** panel gives access to all tags including:

- Camera Make / Model
- Lens info
- ISO, Aperture, Shutter Speed
- GPS coordinates
- Software, Artist, Copyright
- And every other EXIF tag present in the image

---

## ⚠️ Limitations

| Limitation | Details |
|---|---|
| **JPEG only** | EXIF editing only works with JPEG/JPG files. PNG, WebP, and other formats are not supported. |
| **No RAW support** | RAW files (`.CR2`, `.NEF`, `.ARW`, etc.) cannot be edited |
| **Browser memory** | Very large images (50MB+) may be slow due to browser memory constraints |

---

## 📁 Project Structure

```
hello-img/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Animated navigation bar
│   │   ├── ImageUploader.jsx   # Drag & drop upload zone
│   │   ├── ImagePreview.jsx    # Image preview with info tags
│   │   ├── DateEditor.jsx      # Quick date change panel
│   │   ├── MetadataEditor.jsx  # Full EXIF editor slide-over
│   │   ├── DownloadSection.jsx # Download & reset actions
│   │   └── Footer.jsx          # App footer
│   ├── utils/
│   │   └── exifUtils.js        # EXIF read/write/format utilities
│   ├── App.jsx                 # Main app with state management
│   ├── main.jsx                # React entry point
│   └── index.css               # Design system & global styles
├── index.html
├── package.json
└── vite.config.js
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**ShadowFull12**

- GitHub: [@ShadowFull12](https://github.com/ShadowFull12)

---

<p align="center">
  <sub>Made with ❤️ — No uploads, no servers, 100% client-side.</sub>
</p>
