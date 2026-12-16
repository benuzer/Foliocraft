<p align="center">
  <img src="assets/icon.png" alt="FolioCraft App Icon" width="96" />
</p>

<h1 align="center">FolioCraft — Offline Photo to A4 PDF Builder</h1>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-6.4-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Capacitor-8.7-119EFF?logo=capacitor&logoColor=white" alt="Capacitor" />
  <img src="https://img.shields.io/badge/Android-Play_Store_Ready-3DDC84?logo=android&logoColor=white" alt="Android" />
  <img src="https://img.shields.io/badge/iOS-SwiftPM_Ready-000000?logo=apple&logoColor=white" alt="iOS" />
</p>

**FolioCraft** (`com.benuzer.foliocraft`) is a fast, 100% offline, privacy-first mobile and web application that arranges photos into clean, print-ready A4 PDF documents directly on your device.

- **Privacy Policy:** https://benuzer.github.io/Foliocraft/privacy-policy.html
- **Support & FAQ:** https://benuzer.github.io/Foliocraft/support.html

---

## Screenshots

### Mobile Experience (iOS & Android)

| Home & Upload | Live A4 Grid Preview & Export |
| :---: | :---: |
| <img src="docs/screenshots/mobile-home.png" alt="FolioCraft Mobile Home" width="300" /> | <img src="docs/screenshots/mobile-preview.png" alt="FolioCraft Mobile A4 Preview" width="300" /> |

### Desktop & Tablet View

<p align="center">
  <img src="docs/screenshots/desktop-preview.png" alt="FolioCraft Desktop A4 4-Image Grid Preview" width="760" />
</p>

---

## Features

- **100% On-Device A4 PDF Engine (`jsPDF`):** Generates real, standard multi-page A4 PDF documents directly on-device with automatic pagination, aspect-ratio-preserving image containment, white-background transparency normalization, and page numbering — zero cloud uploads or `window.print()` hacks.
- **Flexible Grid Layouts:** Arrange **1 (Full)**, **2 (Half)**, **4 (Quarter)**, or **6 (Compact)** images per A4 page with live preview and per-image removal.
- **Native Mobile Save & Share:** Powered by `@capacitor/filesystem` and `@capacitor/share` for seamless saving to Files/Downloads or sharing via native iOS & Android share sheets.
- **Mobile-First UX:** Full safe-area support (`viewport-fit=cover` + `env(safe-area-inset-*)`), native `@capacitor/status-bar` & `@capacitor/splash-screen` integration, and an accessible custom confirmation modal.
- **Automatic Localization (`en-US` Default + `tr-TR`):** Automatically detects device language (defaulting to English) with one-tap language switching persisted locally.
- **Zero Data Collection:** No accounts, no ads, no analytics, and no external network requests.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, Vite 6, Lucide Icons |
| PDF Engine | `jsPDF` (on-device A4 layout & canvas normalization) |
| Native Runtime | Capacitor 8 (`@capacitor/android`, `@capacitor/ios` via SwiftPM) |
| Native Plugins | `@capacitor/filesystem`, `@capacitor/share`, `@capacitor/status-bar`, `@capacitor/splash-screen` |
| Brand Assets | `@capacitor/assets` (Android adaptive icons, opaque App Store icon, light/dark splash, PWA icons) |
| Testing | Vitest, React Testing Library, jsdom |
| CI/CD | GitHub Actions (`android-build.yml` on Ubuntu + Java 21, `ios-build.yml` on macOS + SwiftPM) |

---

## Project Structure

```text
Foliocraft/
├── .github/workflows/
│   ├── android-build.yml      # Automated test, web build & Android AAB build (Java 21)
│   └── ios-build.yml          # Automated test, SwiftPM Xcode build, signed IPA & TestFlight
├── android/                   # Capacitor Android project (R8/ProGuard + release signing config)
├── ios/                       # Capacitor iOS Xcode project (Swift Package Manager, no CocoaPods)
├── assets/                    # Source 1024x1024 icons, adaptive layers & 2732x2732 splash screens
├── docs/                      # GitHub Pages (Privacy Policy, Support) & Store Release docs
│   ├── index.html
│   ├── privacy-policy.html
│   ├── support.html
│   ├── STORE_LISTING.md       # Global en-US ASO copy, Data Safety, App Privacy & Review Notes
│   └── RELEASE_GUIDE.md       # End-to-end Google Play & Apple App Store release guide
├── public/                    # PWA manifest & web icons (favicon.ico, logo192, logo512)
└── src/
    ├── components/            # Header, UploadZone, Controls, PreviewRenderer, ConfirmModal
    ├── i18n/                  # Automatic EN/TR language detection & LanguageContext
    ├── services/              # Native Capacitor export & shell initialization
    ├── utils/                 # Pagination & jsPDF A4 document engine
    └── test/                  # Unit & component tests (Vitest)
```

---

## Local Development

### Prerequisites
- **Node.js** 22+
- **Android Builds:** JDK 21 (e.g., Android Studio JBR) & Android SDK (API 36)
- **iOS Builds:** macOS with Xcode 16+ (or use the included GitHub Actions `macos-latest` workflow)

### Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit & component tests (single run)
npm test -- --run

# Build production web bundle
npm run build

# Sync web assets and plugins to Android & iOS
npx cap sync
```

### Android Release AAB Build

```bash
# After configuring android/keystore.properties (see android/keystore.properties.example)
npm run build
npx cap sync android
cd android
./gradlew bundleRelease --no-daemon
```

Generated bundle: `android/app/build/outputs/bundle/release/app-release.aab`

---

## CI/CD & Store Release Documentation

- **GitHub Actions Workflows:**
  - [Android Build & AAB](.github/workflows/android-build.yml) — runs tests, builds web bundle, syncs Capacitor Android, and produces a release AAB (signed automatically when `ANDROID_KEYSTORE_*` secrets are set).
  - [iOS Build & TestFlight](.github/workflows/ios-build.yml) — runs tests, syncs Capacitor iOS (SwiftPM), verifies unsigned Xcode build, and archives/uploads a signed `.ipa` to TestFlight when Apple & App Store Connect secrets are configured.
- **Release & Store Docs:**
  - [Release Guide](docs/RELEASE_GUIDE.md)
  - [Store Listing & Privacy Forms](docs/STORE_LISTING.md)
