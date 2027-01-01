# The Quiet Place — AI Chat Prototype

Website chat berbahasa Indonesia dengan karakter fiktif yang terinspirasi dari nilai kasih dan kebijaksanaan dalam ajaran Yesus. Karakter tidak mengaku sebagai Yesus atau menyampaikan wahyu ilahi.

## Persiapan

- Install Node.js 20 atau lebih baru.
- Buat API key di https://platform.openai.com/api-keys.
- Penggunaan OpenAI API ditagihkan terpisah dari langganan ChatGPT. Periksa billing dan batas penggunaan API sebelum digunakan.

## Menjalankan di komputer

1. Ekstrak folder proyek.
2. Buka terminal di folder `the-quiet-place`.
3. Jalankan `npm install`.
4. Salin `.env.example` menjadi `.env`.
5. Buka `.env`, lalu ganti `isi_api_key_di_sini` dengan API key milikmu. Jangan kirim atau bagikan API key tersebut.
6. Jalankan `npm start`.
7. Buka `http://localhost:3000` di browser.

## Catatan keamanan

API key hanya dibaca oleh server dari environment variable `.env`, tidak dikirim ke browser. Jangan mengunggah file `.env` ke GitHub atau membagikannya. Untuk dipublikasikan ke internet, deploy server ini ke layanan hosting yang mendukung Node.js dan masukkan `OPENAI_API_KEY` melalui pengaturan environment variables di dashboard hosting. Tambahkan autentikasi dan pembatasan penggunaan sebelum membuka akses publik.

## Mengubah model

Ubah `OPENAI_MODEL` di `.env` ke model yang tersedia di akun API-mu.
