# FolioCraft — Play Store & App Store Yayın Rehberi

Bu rehber, **FolioCraft** (`com.benuzer.foliocraft`, v`1.0.0`) projesinin Google Play Store ve Apple App Store'a güvenli biçimde imzalanması, derlenmesi ve yayına alınması için uçtan uca adımları özetler.

---

## Ön Hazırlık: Destek E-postasını Doğrula
GitHub Pages'ı yayına almadan önce aşağıdaki dosyalarda destek e-postasının `benebuben@gmail.com` olduğunu doğrula. Adres değişirse bu dosyalardaki adresi de güncelle:
- `docs/index.html`
- `docs/privacy-policy.html`
- `docs/support.html`
- `docs/STORE_LISTING.md`

---

## 1. GitHub Pages ile Gizlilik Politikası ve Destek Sayfasını Yayınla
Mağaza başvurularında canlı HTTPS URL zorunludur. `docs/` klasörü GitHub Pages için hazırdır:

1. Değişiklikleri GitHub deposuna push et.
2. GitHub deposunda **Settings > Pages** bölümüne git.
3. **Source:** `Deploy from a branch` seç.
4. **Branch:** `master` (veya `main`) ve klasör olarak **`/docs`** seçip **Save** de.
5. Birkaç dakika içinde canlı adreslerin hazır olur:
   - **Privacy Policy URL:** `https://<KULLANICI_ADIN>.github.io/<REPO_ADIN>/privacy-policy.html`
   - **Support URL:** `https://<KULLANICI_ADIN>.github.io/<REPO_ADIN>/support.html`

---

## 2. Android Upload Keystore Oluşturma ve Yerel İmzalama

> **ÖNEMLİ:** Keystore dosyasını (`*.jks`) ve `keystore.properties` dosyasını **asla Git'e commit etme**. Keystore dosyasını ve şifrelerini güvenli bir şifre yöneticisinde / harici yedekte sakla; kaybedersen mevcut uygulamaya güncelleme yayınlayamazsın.

1. PowerShell'de repodan dışarıda (`C:\keys\`) Upload Keystore oluştur:
   ```powershell
   New-Item -ItemType Directory -Force -Path "C:\keys" | Out-Null

   & "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkeypair -v `
     -keystore "C:\keys\foliocraft-upload.jks" `
     -storetype PKCS12 `
     -keyalg RSA `
     -keysize 2048 `
     -validity 10000 `
     -alias foliocraft-upload
   ```
2. `android/keystore.properties.example` dosyasını `android/keystore.properties` adıyla kopyala ve kendi şifrelerini yaz:
   ```properties
   storeFile=C:/keys/foliocraft-upload.jks
   storePassword=SENIN_STORE_SIFREN
   keyAlias=foliocraft-upload
   keyPassword=SENIN_KEY_SIFREN
   ```
3. Yerel imzalı AAB üretmek için:
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
   npm run build
   npx cap sync android
   cd android
   .\gradlew.bat bundleRelease --no-daemon
   ```
   Çıktı dosyası: `android/app/build/outputs/bundle/release/app-release.aab`

---

## 3. GitHub Secrets Tanımlama (CI/CD Otomatik İmzalı Derleme)

GitHub deposunda **Settings > Secrets and variables > Actions > New repository secret** altından aşağıdaki anahtarları ekleyebilirsin:

### Android Secrets (`.github/workflows/android-build.yml`)
| Secret Adı | Açıklama |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | `.jks` dosyasının base64 metni (`[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\keys\foliocraft-upload.jks"))`) |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore şifresi (`storePassword`) |
| `ANDROID_KEY_ALIAS` | Anahtar takma adı (`foliocraft-upload`) |
| `ANDROID_KEY_PASSWORD` | Anahtar şifresi (`keyPassword`) |

### iOS Secrets (`.github/workflows/ios-build.yml` — SwiftPM, macOS Runner)
| Secret Adı | Açıklama |
| --- | --- |
| `APPLE_CERTIFICATE_BASE64` | Apple Distribution `.p12` sertifikasının base64 metni |
| `APPLE_CERTIFICATE_PASSWORD` | `.p12` dışa aktarma şifresi |
| `APPLE_PROVISIONING_PROFILE_BASE64` | `com.benuzer.foliocraft` için App Store `.mobileprovision` dosyasının base64 metni |
| `APPLE_TEAM_ID` | Apple Developer 10 karakterlik Team ID |
| `APP_STORE_CONNECT_API_KEY_ID` | *(TestFlight yüklemesi için)* App Store Connect API Key ID |
| `APP_STORE_CONNECT_ISSUER_ID` | *(TestFlight yüklemesi için)* App Store Connect Issuer ID |
| `APP_STORE_CONNECT_PRIVATE_KEY` | *(TestFlight yüklemesi için)* `.p8` özel anahtar içeriği |

> Not: iOS veya Android secret'ları henüz eklenmemiş olsa bile her iki GitHub Actions iş akışı imzasız doğrulama derlemesi (PR/push kontrolü) olarak sorunsuz çalışır.

---

## 4. Google Play Store Yayın Akışı

1. [Google Play Console](https://play.google.com/console) üzerinden geliştirici hesabına giriş yap (tek seferlik $25 kayıt ücreti) ve **Uygulama Oluştur** de.
2. **Mağaza Listelemesi:** `docs/STORE_LISTING.md` içindeki TR/EN başlık, kısa/uzun açıklamaları yapıştır.
   - Gerekli görseller: `512x512` PNG uygulama ikonu (`public/logo512.png`), `1024x500` öne çıkan grafik (Feature Graphic), en az 2 telefon ekran görüntüsü.
3. **Uygulama İçeriği (App Content):**
   - **Gizlilik Politikası:** GitHub Pages `privacy-policy.html` URL'sini gir.
   - **Veri Güvenliği (Data Safety):** `docs/STORE_LISTING.md` Bölüm 5'e göre **"Hayır (Veri toplanmıyor)"** olarak doldur.
   - **Reklamlar:** Reklam içermiyor.
   - **İçerik Derecelendirmesi:** Anketi doldur (yardımcı uygulama — PEGI 3 / 3+).
4. **Kapalı Test (Bireysel Hesaplar İçin Zorunlu — 12 Testçi / 14 Gün):**
   - Bireysel (Personal) Play Console hesaplarında Production başvurusu açılmadan önce **Kapalı Test (Closed Testing)** kanalına imzalı `app-release.aab` yüklenmelidir.
   - En az **12 testçinin** test bağlantısından katılması ve **kesintisiz 14 gün** boyunca uygulamayı test etmesi gerekir.
   - 14 gün tamamlandığında **Apply for production access** formunu gönderip Production kanalından yayına al.

---

## 5. Apple App Store & TestFlight Yayın Akışı

1. [Apple Developer Portal](https://developer.apple.com) hesabına (yıllık $99) giriş yap:
   - **Identifiers:** `com.benuzer.foliocraft` Bundle ID'sini kaydet.
   - **Certificates:** **Apple Distribution** sertifikası oluşturup `.p12` olarak dışa aktar.
   - **Profiles:** `com.benuzer.foliocraft` için **App Store Connect** Provisioning Profile oluştur (`.mobileprovision`).
2. [App Store Connect](https://appstoreconnect.apple.com) üzerinden **My Apps > + > New App** diyerek `com.benuzer.foliocraft` için uygulamayı oluştur.
   - **App Store Connect > Users and Access > Integrations > App Store Connect API** altından bir API anahtarı (`.p8`, rol: App Manager) oluştur.
3. Yukarıdaki iOS Secret'larını GitHub deposuna ekle.
4. GitHub Actions'ta **iOS Build & TestFlight** iş akışını **`Run workflow`** ile (`upload_to_testflight: true`) tetikle.
   - `macos-latest` üzerinde SwiftPM ile derlenip imzalanan `.ipa` otomatik olarak **TestFlight**'a yüklenir.
5. **TestFlight Testi:** Kendi iPhone/iPad cihazında TestFlight üzerinden yükleyip fotoğraf seçme, 1/2/4/6 yerleşim, A4 PDF dışa aktarma, Share Sheet ve TR/EN dil geçişini doğrula.
6. **App Store Gönderimi:**
   - `docs/STORE_LISTING.md` içindeki EN/TR metinleri, 100 karakterlik anahtar kelimeleri, **App Privacy ("Data Not Collected")** cevaplarını, Support/Privacy Policy URL'lerini ve **App Review Notes** metnini doldur.
   - 6.7" / 6.9" iPhone ekran görüntülerini yükle, TestFlight derlemesini seç ve **Add for Review** ile Apple incelemesine gönder.

---

## 6. Yeni Sürüm Yayınlarken Güncellenecek Yerler
Her yeni sürümde aşağıdakileri senkron artır:
- `package.json` → `"version"` (örn. `"1.0.1"`)
- `android/app/build.gradle` → `versionCode` (+1 artır) ve `versionName` (`"1.0.1"`)
- `ios/App/App.xcodeproj/project.pbxproj` → `MARKETING_VERSION` (`1.0.1`) ve `CURRENT_PROJECT_VERSION` (+1 artır; CI'da `GITHUB_RUN_NUMBER` ile otomatik artar)
