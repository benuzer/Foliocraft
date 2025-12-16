# 📄 FolioCraft - Smart PDF Creator.

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![React](https://img.shields.io/badge/React-18.2-61DAFB.svg?style=flat&logo=react) ![Vite](https://img.shields.io/badge/Vite-4.4-646CFF.svg?style=flat&logo=vite) ![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8.svg)

**FolioCraft**, resimlerinizi saniyeler içinde profesyonel ve düzenli PDF belgelerine dönüştüren modern, web tabanlı ve mobil uyumlu bir uygulamadır.

---

## 🚀 Özellikler (Features)

- **🖼️ Sürükle & Bırak (Drag & Drop):** Resimlerinizi kolayca yükleyin.
- **✨ Akıllı Düzenler (Smart Layouts):**
  - Tam Sayfa (Full Page)
  - Yarım Sayfa (2 Grid - Ödevler için ideal)
  - Çeyrek Sayfa (4 Grid)
  - Kompakt (6 Grid)
- **📱 Mobil Uyumlu (Mobile First):** Telefondan, tabletten ve bilgisayardan tam erişim. PWA desteği ile ana ekrana eklenebilir.
- **🖨️ Native PDF Çıktısı:** Tarayıcının kendi yazdırma motorunu kullanarak en yüksek kalitede, filigransız çıktı.
- **⚡ Şimşek Hızı:** React ve Vite altyapısı sayesinde anlık render.
- **🛡️ Gizlilik Odaklı:** Tüm işlemler tarayıcınızda (Client-Side) gerçekleşir. Resimleriniz sunucuya yüklenmez.

---

## 🛠️ Kurulum ve Çalıştırma (Installation)

### Gereksinimler
- Node.js (v16 veya üzeri)

### Adımlar

1. **Projeyi Klonlayın:**
   ```bash
   git clone https://github.com/KULLANICI_ADINIZ/FolioCraft.git
   cd FolioCraft
   ```

2. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
   ```

3. **Uygulamayı Başlatın:**
   ```bash
   npm run dev
   ```
   
4. **Tarayıcıda Açın:**
   `http://localhost:5173` adresine gidin.

---

## 📱 Android / Play Store

Bu proje **Capacitor** ile mobil uygulama (APK/AAB) haline getirilmiştir.

Build almak için:
```bash
npm run build
npx cap sync
npx cap open android
```
Ardından Android Studio üzerinden imzalı APK oluşturabilirsiniz.

---

## 🧪 Testler

Proje **Vitest** ile test edilmiştir. Testleri çalıştırmak için:

```bash
npm test
```

---

## 🏗️ Teknoloji Yığını (Tech Stack)

- **Frontend:** React.js
- **Build Tool:** Vite
- **Language:** JavaScript (ES6+)
- **Styling:** CSS3 (Variables, Responsive Design)
- **Mobile:** Capacitor (Android Support)
- **Testing:** Vitest, React Testing Library

---

## 🤝 Katkıda Bulunma

Pull request'ler kabul edilir. Büyük değişiklikler için önce tartışmak adına bir issue açınız.

---

**Geliştirici:** FolioCraft Team
