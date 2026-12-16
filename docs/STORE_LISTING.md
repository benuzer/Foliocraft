# FolioCraft — Global Store Listing (`en-US` Primary), Privacy Forms & App Review Notes

- **Primary Storefront Language:** English (`en-US`) — Global Launch
- **Secondary Localization:** Turkish (`tr-TR`) *(optional, included in Section 6)*
- **Package Name / Bundle ID:** `com.benuzer.foliocraft`
- **Version:** `1.0.0` (Build `1`)
- **Primary Category:** Productivity
- **Secondary Category (App Store):** Utilities
- **Monetization:** Free (No Ads, No In-App Purchases, No Subscriptions)
- **Live URLs (GitHub Pages):**
  - **Privacy Policy URL:** `https://benuzer.github.io/Foliocraft/privacy-policy.html`
  - **Support URL:** `https://benuzer.github.io/Foliocraft/support.html`

---

## 1. Apple App Store — Global Primary (`en-US`)

### App Name *(max 30 chars)*
`FolioCraft: Photo to A4 PDF` *(27 chars)*

### Subtitle *(max 30 chars)*
`Offline Image Grid PDF Maker` *(28 chars)*

### Promotional Text *(max 170 chars — editable anytime without a new build)*
`Arrange photos, notes, and receipts into clean A4 PDF pages (1, 2, 4, or 6 per page) completely offline. No watermarks, no accounts, and zero cloud uploads.` *(156 chars)*

### Keywords *(max 100 chars — comma-separated, no spaces, no duplicates with Name/Subtitle)*
`converter,collage,layout,document,pages,print,share,receipts,notes,scanner,combine,merge,pics,sheet` *(99 chars)*

> **ASO Tip:** Apple indexes words from your App Name (`FolioCraft`, `Photo`, `A4`, `PDF`) and Subtitle (`Offline`, `Image`, `Grid`, `Maker`) automatically, so the 99-character Keywords field above avoids repeating them and maximizes global search discovery.

### Description
Turn your photos, screenshots, receipts, and study notes into clean, print-ready A4 PDF documents in seconds — 100% offline and directly on your device.

FolioCraft is designed for speed, clarity, and complete privacy. Pick your images, choose how many fit on each A4 page, inspect the live layout, and export a crisp multi-page PDF without watermarks, sign-ups, or cloud uploads.

**Key Features**
- **Flexible A4 Grid Layouts:** Place 1 (Full Page), 2 (Half Page), 4 (Quarter Grid), or 6 (Compact Grid) images per A4 page.
- **Live Multi-Page A4 Preview:** Verify exact pagination, page numbers, and image placement before exporting; remove individual photos with a single tap.
- **Smart Aspect Ratio Preservation:** Every image fits cleanly inside its A4 grid cell without cropping, stretching, or distortion.
- **Real Standard A4 PDF Engine:** Generates portable, high-clarity A4 PDF files with automatic pagination and page numbers.
- **Native Save & Share:** Save directly to the Files app or share instantly via Mail, Messages, AirDrop, WhatsApp, or Drive using the native Share Sheet.
- **100% Private & Offline:** Every step happens locally on your device. Zero tracking, zero ads, no account required, and your photos never leave your device.
- **Clean, Distraction-Free Interface:** Adapts automatically to English or Turkish with one-tap language switching.

Perfect for expense receipts, lecture notes, ID & document copies, printable photo sheets, homework packets, and quick work reports.

---

## 2. Google Play Store — Global Primary (`en-US`)

### App Name *(max 30 chars)*
`FolioCraft: Photo to A4 PDF` *(27 chars)*

### Short Description *(max 80 chars)*
`Convert photos into clean A4 PDF grids offline. 1, 2, 4, or 6 images per page.` *(78 chars)*

### Full Description *(max 4000 chars)*
Turn your photos, screenshots, receipts, and notes into clean, print-ready A4 PDF documents in seconds — completely offline and directly on your device.

FolioCraft lets you combine multiple images onto standard A4 pages without complicated tools, watermarks, sign-up walls, or cloud uploads.

**Why FolioCraft?**
- **4 Smart A4 Page Layouts:** Choose 1 (Full), 2 (Half), 4 (Quarter), or 6 (Compact) images per A4 page.
- **Instant Live A4 Preview:** See exact page counts, layouts, and page numbers before saving, and remove any unwanted image with one tap.
- **No Cropping or Distortion:** Preserves each photo's natural aspect ratio inside crisp, balanced margins.
- **True A4 PDF Output:** Produces lightweight, standard A4 PDF files ready for printing, archiving, or emailing.
- **Fast Native Sharing:** Save to your device storage or share directly to Gmail, Drive, WhatsApp, and more via the Android share sheet.
- **100% Offline & Private:** All processing happens locally on your phone or tablet. No accounts, no ads, no analytics, and zero files uploaded to any server.

Ideal for students, professionals, and everyday tasks: lecture notes, receipts, document copies, study sheets, work reports, and printable photo collages.

---

## 3. Google Play — Data Safety Form Answers

| Question | Answer |
| --- | --- |
| Does your app collect or share any of the required user data types? | **No** |
| Is all of the user data collected by your app encrypted in transit? | **N/A** (No data collected or transmitted) |
| Do you provide a way for users to request that their data is deleted? | **N/A** (No accounts or server-stored data) |
| Contains ads? (*App Content > Ads*) | **No, my app does not contain ads** |
| App Access (*App Content > App access*) | **All functionality is available without special access** |
| Content Rating | **Everyone / PEGI 3 / IARC 3+** (Utility app; no UGC, ads, or restricted content) |
| Privacy Policy URL | `https://benuzer.github.io/Foliocraft/privacy-policy.html` |

---

## 4. Apple App Store — App Privacy (Nutrition Label) Answers

| Question | Answer |
| --- | --- |
| Do you or your third-party partners collect data from this app? | **No, we do not collect data from this app** |
| Displayed App Privacy Label | **Data Not Collected** |
| Export Compliance (`ITSAppUsesNonExemptEncryption`) | **No** (`<false/>` already configured in `ios/App/App/Info.plist`) |
| Sign-In Required | **No** |
| Age Rating | **4+** (All content frequency questions: **None**) |

---

## 5. Apple App Review — Review Notes (`en-US`)

Paste into **App Store Connect > App Review Information > Notes**:

```text
Thank you for reviewing FolioCraft.

- Sign-In / Account: No account, sign-in, or demo credentials are required. All features are immediately accessible upon launch.
- Offline & Privacy: FolioCraft operates 100% offline on-device. User-selected images are arranged into standard A4 PDF documents locally via jsPDF and never leave the device unless the user explicitly exports them through the native iOS Share Sheet.
- Permissions Explained:
  * NSPhotoLibraryUsageDescription / NSCameraUsageDescription: Triggered only when the user taps the upload area to choose images from their Photo Library or capture a new photo for their PDF.
  * NSPhotoLibraryAddUsageDescription: Used only if the user explicitly saves an exported item to their Photo Library.
- Step-by-Step Verification:
  1. Tap the upload area ("Tap or drop images here") and select 2 or more images from the Photo Library.
  2. Change the "Page Layout" selector (1, 2, 4, or 6 images per page) to preview live A4 pagination.
  3. Optionally tap the "X" button on any image to remove it, or tap "Clear" to test the confirmation dialog.
  4. Tap "Save / Share PDF" to generate a multi-page A4 PDF and open the native iOS Share Sheet (e.g., Save to Files).
  5. Optionally tap the EN / TR button in the top-right header to verify bilingual localization.

Contact: SENIN_EPOSTA@ORNEK.COM
```

---

## 6. Optional Secondary Localization — Turkish (`tr-TR`)

- **App Name *(max 30 chars)*:** `FolioCraft: Fotoğraf A4 PDF` *(27 chars)*
- **App Store Subtitle *(max 30 chars)*:** `Çevrimdışı A4 PDF Oluşturucu` *(28 chars)*
- **Google Play Short Description *(max 80 chars)*:** `Fotoğrafları çevrimdışı A4 PDF'e dönüştürün. Sayfada 1, 2, 4 veya 6 görsel.` *(75 chars)*
- **App Store Keywords *(max 100 chars)*:** `belge,resim,birleştir,sayfa,düzen,dönüştürücü,paylaş,kolaj,not,fiş,yazdır,tarayıcı,galeri,dosya` *(95 chars)*
- **Full Description (TR):**
  Fotoğraflarınızı, ders notlarınızı ve fişlerinizi saniyeler içinde düzenli A4 PDF sayfalarına dönüştürün — tamamen çevrimdışı ve doğrudan cihazınızda.
  Sayfada 1, 2, 4 veya 6 görsel düzeni, canlı A4 önizleme, kırpmadan en-boy oranı koruması ve sistem paylaşım menüsüyle anında PDF kaydetme/paylaşma sunar. Hesap, reklam veya bulut yüklemesi yoktur; tüm işlemler cihaz içinde gerçekleşir.
