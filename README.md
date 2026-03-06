# 🎬 StreamFlix

Sebuah aplikasi pencarian film berbasis web yang responsif, dibangun menggunakan **React.js** dan **Vite**. Aplikasi ini memanfaatkan **OMDb API** untuk menampilkan daftar film berdasarkan kata kunci pencarian dan menyajikan detail komprehensif untuk setiap film.

## ✨ Fitur Utama

* **Pencarian Real-time**: Mencari judul film secara dinamis menggunakan OMDb API.
* **Tampilan Detail Film**: Menampilkan pop-up (modal) berisi informasi lengkap film (sinopsis, rating IMDb, sutradara, aktor, genre, dll).
* **Desain Responsif**: Antarmuka yang dioptimalkan untuk perangkat *mobile*, *tablet*, maupun *desktop* menggunakan Tailwind CSS.
* **State Management & Error Handling**: Menangani status *loading* dan memberikan umpan balik visual jika film tidak ditemukan atau terjadi kesalahan jaringan.
* **Keamanan Kredensial**: Menggunakan *Environment Variables* (`.env`) untuk mengamankan API Key.

## 🛠️ Teknologi yang Digunakan

* **[React 18](https://react.dev/)**: *Library* utama untuk membangun antarmuka pengguna berbasis komponen (*Functional Components & Hooks*).
* **[Vite](https://vitejs.dev/)**: *Build tool* modern yang memberikan pengalaman pengembangan super cepat.
* **[Tailwind CSS](https://tailwindcss.com/)**: *Utility-first CSS framework* untuk proses *styling* yang cepat dan konsisten.
* **[OMDb API](http://www.omdbapi.com/)**: RESTful API pihak ketiga untuk mengambil data dan poster film.

## 📂 Struktur Folder

Project ini diatur dengan arsitektur yang memisahkan antara UI dan logika pemanggilan data:

```
src/
├── components/       # Komponen UI yang dapat digunakan kembali
│   ├── MovieCard.jsx # Komponen kartu untuk daftar film
│   └── MovieDetail.jsx # Komponen modal untuk detail spesifik film
├── services/         # Logika interaksi dengan layanan eksternal
│   └── api.js        # Konfigurasi fetch dan endpoint OMDb API
├── App.jsx           # Komponen utama penyusun aplikasi (State Management)
├── index.css         # Konfigurasi Tailwind & Global CSS
└── main.jsx          # Entry point aplikasi React
