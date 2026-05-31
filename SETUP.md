# 📱 Cara Menjalankan Sebar - Step by Step

## ⚡ Quick Start (3 Steps Only!)

### Step 1: Setup Database (One Time)
Buka PowerShell dan jalankan:
```powershell
cd c:\Users\User\Downloads\sebaar
npm run initdb
```

✅ Database selesai! Sudah ada demo account `travelgirl`.

### Step 2: Run Backend
Masih di terminal yang sama:
```powershell
npm run dev
```

✅ Backend running di `http://localhost:4000`

### Step 3: Run Frontend (Terminal Baru)
Buka PowerShell baru:
```powershell
cd c:\Users\User\Downloads\sebaar\client
npm run dev
```

✅ Frontend running di `http://localhost:5173`

---

## 🎮 Buka Aplikasi

1. Akses: `http://localhost:5173`
2. Login dengan:
   - **Username**: `travelgirl`
   - **Password**: `demo123`
3. Pilih bahasa → Explore map, trips, messages, profile!

---

## ⚙️ Konfigurasi

### Development (Recommended - SQLite)
Saat ini sudah dikonfigurasi untuk SQLite (no setup needed).

File `.env`:
```
NODE_ENV=development
JWT_SECRET=demo-secret-key-change-in-production
CLIENT_ORIGIN=http://localhost:5173
PORT=4000
```

### Production (PostgreSQL)

Jika ingin gunakan PostgreSQL:

1. Install PostgreSQL
2. Buat database:
   ```sql
   CREATE DATABASE sebar;
   ```
3. Update `.env`:
   ```
   NODE_ENV=production
   DATABASE_URL=postgres://user:password@localhost:5432/sebar
   JWT_SECRET=your-secret-key
   CLIENT_ORIGIN=http://localhost:5173
   PORT=4000
   ```
4. Run migrations:
   ```powershell
   npm run migrate
   ```

---

## 📁 Folder Structure

```
sebaar/
├── server.js                 ← Backend entry point
├── package.json              ← Backend dependencies
├── .env                      ← Config (development)
├── db/
│   ├── sebar.db              ← SQLite database
│   ├── initdb.js             ← Initialize DB
│   └── migrate.js            ← PostgreSQL migrations
├── models/                   ← Database models
├── routes/                   ← API endpoints
├── middleware/               ← JWT auth
└── client/
    ├── src/                  ← React components
    ├── package.json          ← Frontend dependencies
    └── vite.config.js        ← Build config
```

---

## 🔑 Demo Account
- **Username**: `travelgirl`
- **Password**: `demo123`

---

## 📍 Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token

### Users
- `GET /api/users/me` - Get current profile
- `PATCH /api/users/me` - Update profile
- `GET /api/users/:id` - Get user profile

### Trips
- `GET /api/trips` - Get all trips (filter by status)
- `POST /api/trips` - Create trip
- `GET /api/trips/:id` - Get trip detail
- `PATCH /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Messages
- `GET /api/messages/conversations` - Get all conversations
- `GET /api/messages/conversation/:friendId` - Get chat history
- `POST /api/messages/send` - Send message
- `PATCH /api/messages/read` - Mark as read

### Friends
- `GET /api/friends` - Get friend list
- `POST /api/friends/request` - Send friend request
- `POST /api/friends/respond` - Accept/block request

### Notifications
- `GET /api/notifications` - Get notifications
- `PATCH /api/notifications/read/:id` - Mark as read

---

## 🐛 Troubleshooting

### Port sudah dipakai
Ubah di `.env`:
```
PORT=5000
```

### Module not found error
Jalankan di folder masing-masing:
```powershell
npm install
npm cache clean --force
npm install
```

### Database error
Reset database:
```powershell
del db/sebar.db
npm run initdb
```

### Frontend tidak connect ke backend
Pastikan:
1. Backend running di `http://localhost:4000`
2. `.env` di client ada `VITE_API_BASE=http://localhost:4000/api`

---

## 🎯 Features

✅ Multi-language support (English, Indonesia, 右手)  
✅ Login / Signup with JWT auth  
✅ Profile editing  
✅ Map page dengan OpenStreetMap  
✅ Trip management (create, filter, edit)  
✅ Direct message dan real-time chat  
✅ Notifications & friend system  
✅ Mobile-first soft pink UI  
✅ SQLite development / PostgreSQL production  

---

## 🚀 Next Steps

- Customize theme colors di `client/src/styles/globals.css`
- Add Socket.IO for real-time messages
- Deploy ke Railway (backend) + Vercel (frontend)
- Add user avatar upload ke Cloudinary

Enjoy! 🌸

