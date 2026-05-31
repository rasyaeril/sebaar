const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, 'sebar.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
    process.exit(1);
  }
  console.log('Connected to SQLite database');
});

// Helper to run queries with Promise
function runQuery(query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, function(err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function getQuery(query, params = []) {
  return new Promise((resolve, reject) => {
    db.get(query, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

// Main initialization
(async () => {
  try {
    // Enable foreign keys
    await runQuery('PRAGMA foreign_keys = ON');

    // Drop tables if they exist
    await runQuery('DROP TABLE IF EXISTS messages');
    await runQuery('DROP TABLE IF EXISTS notifications');
    await runQuery('DROP TABLE IF EXISTS friends');
    await runQuery('DROP TABLE IF EXISTS trips');
    await runQuery('DROP TABLE IF EXISTS users');

    // Create users table
    await runQuery(`
      CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        full_name TEXT NOT NULL,
        bio TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        city TEXT DEFAULT '',
        country TEXT DEFAULT '',
        avatar_initials TEXT NOT NULL,
        language_preference TEXT DEFAULT 'id',
        is_active BOOLEAN DEFAULT 1,
        join_date DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create trips table
    await runQuery(`
      CREATE TABLE trips (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        destination TEXT NOT NULL,
        start_date DATE,
        end_date DATE,
        status TEXT DEFAULT 'upcoming',
        notes TEXT DEFAULT '',
        budget INTEGER DEFAULT 0,
        spent INTEGER DEFAULT 0,
        cover_emoji TEXT DEFAULT '✈️',
        category TEXT DEFAULT 'travel',
        is_public BOOLEAN DEFAULT 0,
        latitude REAL,
        longitude REAL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create messages table
    await runQuery(`
      CREATE TABLE messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sender_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        receiver_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        text TEXT NOT NULL,
        media_url TEXT,
        is_read BOOLEAN DEFAULT 0,
        sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        read_at DATETIME
      )
    `);

    // Create notifications table
    await runQuery(`
      CREATE TABLE notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        type TEXT NOT NULL,
        title TEXT NOT NULL,
        body TEXT NOT NULL,
        is_read BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create friends table
    await runQuery(`
      CREATE TABLE friends (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        friend_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Check if demo user exists
    const existingUser = await getQuery('SELECT id FROM users WHERE username = ?', ['travelgirl']);
    
    if (!existingUser) {
      // Hash password
      const hash = await bcrypt.hash('demo123', 12);

      // Insert demo user
      const userResult = await runQuery(
        `INSERT INTO users (email, username, password, full_name, bio, phone, city, country, avatar_initials, language_preference)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ['travelgirl@example.com', 'travelgirl', hash, 'Travel Girl', 'Nomadic storyteller yang suka trip penuh warna.', '+628123456789', 'Jakarta', 'Indonesia', 'TG', 'id']
      );

      const userId = userResult.lastID;

      // Insert demo trips
      await runQuery(
        `INSERT INTO trips (user_id, title, destination, start_date, end_date, status, notes, budget, spent, cover_emoji, category, is_public, latitude, longitude)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [userId, 'Seaside Sunrise', 'Bali', '2026-08-21', '2026-08-28', 'upcoming', 'Rencana mengunjungi pantai-pantik cantik, warung lokal, dan yoga sunrise.', 8000000, 0, '🌊', 'beach', 1, -8.409518, 115.188919]
      );

      await runQuery(
        `INSERT INTO trips (user_id, title, destination, start_date, end_date, status, notes, budget, spent, cover_emoji, category, is_public, latitude, longitude)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [userId, 'Jakarta Cafe Crawl', 'Jakarta', '2026-05-04', '2026-05-06', 'completed', 'Berburu kopi spesialti dan street art di Sudirman.', 1200000, 1100000, '☕', 'food', 0, -6.21462, 106.84513]
      );

      // Insert demo notifications
      await runQuery(
        `INSERT INTO notifications (user_id, type, title, body) VALUES (?, ?, ?, ?)`,
        [userId, 'welcome', 'Selamat Datang di Sebar', 'Halo travelgirl! Siap menjelajah dan mengobrol dengan traveller lain?']
      );

      await runQuery(
        `INSERT INTO notifications (user_id, type, title, body) VALUES (?, ?, ?, ?)`,
        [userId, 'trip', 'Trip Baru Tersimpan', 'Seaside Sunrise sudah ditambahkan ke daftar trip Anda.']
      );

      console.log('✅ Demo data seeded successfully!');
    } else {
      console.log('⚠️ Demo user already exists');
    }

  } catch (error) {
    console.error('❌ Error during initialization:', error.message);
    process.exit(1);
  } finally {
    db.close((err) => {
      if (err) console.error('Database close error:', err);
      console.log('Database initialization complete!');
      process.exit(0);
    });
  }
})();
