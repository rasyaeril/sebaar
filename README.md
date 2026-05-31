# Sebar

Aplikasi Sebar adalah platform travel companion dan social app yang dikembangkan dengan arsitektur:
- Backend: Node.js + Express + PostgreSQL + Socket.IO
- Frontend: React + Vite

## Struktur proyek

- `/server.js` - entry point backend Express + Socket.IO
- `/routes/` - endpoint REST API (auth, users, trips, messages, notifications, friends)
- `/models/` - model database PostgreSQL
- `/middleware/` - JWT authentication middleware
- `/db/` - migrasi SQL dan seeding demo data
- `/client/` - aplikasi React mobile-first dengan halaman login, signup, map, trips, messages, chat, profile

## Database & migrations

- `db/migrations/001_create_tables.sql` - skema PostgreSQL untuk users, trips, messages, notifications, friends
- `db/migrations/002_seed_demo.sql` - demo account `travelgirl` / `demo123`
- `db/migrate.js` - script untuk menjalankan migrasi

## Menjalankan backend

1. Salin `.env.example` ke `.env`
2. Isi `DATABASE_URL` dan `JWT_SECRET`
3. Jalankan `npm install`
4. Jalankan `npm run migrate`
5. Jalankan `npm run dev`

## Menjalankan frontend

1. Masuk ke folder `client`
2. Jalankan `npm install`
3. Jalankan `npm run dev`

## Demo credentials

- Username: `travelgirl`
- Password: `demo123`

## Fitur utama

- Multi-language support (English, Indonesia, 右手)
- Login / Signup / Profile editing
- Map page dengan OpenStreetMap embed
- Trip management dengan filter status
- Direct message dan chat
- Notification dan friend request API skeleton
- Mobile-first UI dengan gaya soft pink watercolor
