# Dummy Website - Node.js Application

Ini adalah konversi dari aplikasi login HTML statis menjadi aplikasi Node.js dengan Express.js.

## Struktur Folder

```
Dummy Website/
├── server.js          # Server utama dengan Express
├── package.json       # Dependencies dan scripts
├── README.md          # File ini
└── public/
    ├── home.html      # Halaman login dengan JavaScript
    └── assets/        # Folder untuk assets (CSS, JS, images)
```

## Setup dan Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Jalankan server:**
   ```bash
   npm start
   ```
   
   Atau untuk development dengan auto-reload:
   ```bash
   npm run dev
   ```

3. **Akses aplikasi:**
   Buka browser dan kunjungi: `http://localhost:3000`

## Fitur

- ✅ Halaman login responsif dengan Bootstrap 5
- ✅ Form handling dengan JavaScript
- ✅ API endpoint untuk login (`POST /`)
- ✅ API endpoint untuk Google authentication (`POST /auth/google`)
- ✅ Modal alerts untuk feedback pengguna
- ✅ Static file serving

## API Endpoints

### POST /
Handle login form submission
```json
{
  "username": "user@example.com",
  "password": "password123",
  "remember": true
}
```

### POST /auth/google
Handle Google authentication

## Teknologi yang Digunakan

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Body-parser** - Middleware untuk parsing request
- **Bootstrap 5** - Frontend framework
- **Nodemon** (dev) - Auto-reload server

## Catatan

- Server berjalan di port 3000 (dapat diubah via environment variable `PORT`)
- File HTML dipindahkan ke folder `/public`
- Semua logika backend ada di `server.js`
- Form submission menggunakan AJAX untuk pengalaman yang lebih baik
- Belum terintegrasi dengan database, tambahkan sesuai kebutuhan

## Development

Untuk menambah fitur lebih lanjut:
1. Edit `server.js` untuk menambah routes atau middleware
2. Edit `public/home.html` untuk mengubah UI
3. Tambahkan database integration (MongoDB, MySQL, dll)
4. Implement authentication system (JWT, Sessions, dll)
