# APLI ABSENSI — Panduan Build APK & Online Hosting
**created: Boni Iskandar, S.Kom.**

Karena lingkungan build Android SDK / Gradle / `aapt2` / `d8` tidak tersedia langsung di sandbox ini, paket ini menyediakan **jalur build APK otomatis berbasis cloud (GitHub Actions)** + **aplikasi klien online siap bungkus** + **konfigurasi hosting online**.

## Cara 1: Build APK Otomatis via GitHub Actions (Tanpa Android Studio)
1. Buat repository baru di GitHub, lalu upload isi folder ini.
2. Push ke branch `main`.
3. Buka tab **Actions** → workflow **Build APLI ABSENSI APK** akan berjalan otomatis.
4. Setelah selesai, unduh artifact **`APLI-ABSENSI-debug-apk`** (berisi `.apk` siap instal di HP Android).

## Cara 2: Build APK Lokal (Capacitor / Android Studio)
```bash
npm install
npx cap add android
npx cap copy android
cd android && ./gradlew assembleDebug
```

## Cara 3: Menjalankan Server & Dashboard Online
- Hubungkan repo ke **Render** (menggunakan `render.yaml`) atau **Railway** / **VPS**.
- Setel `API_BASE_URL` di `www/index.html` ke URL HTTPS server Anda.
