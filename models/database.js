const path = require('path');
require('dotenv').config();

let db;

if (process.env.NODE_ENV === 'production' && process.env.DATABASE_URL) {
  // PostgreSQL for production
  const { Pool } = require('pg');
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  db = {
    query: (text, params) => pool.query(text, params),
    pool,
  };
} else {
  // SQLite for development
  const sqlite3 = require('sqlite3').verbose();
  const dbPath = path.join(__dirname, '..', 'db', 'sebar.db');

  const sqlite = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('SQLite connection error:', err);
  });

  sqlite.run('PRAGMA foreign_keys = ON');

  db = {
    query: (text, params) => {
      return new Promise((resolve, reject) => {
        const sql = text.replace(/NOW\(\)/gi, "datetime('now')");
        const sqliteSql = sql.replace(/\$(\d+)/g, '?');

        const sqliteParams = [];
        const placeholderMatches = [...sql.matchAll(/\$(\d+)/g)];
        placeholderMatches.forEach((match) => {
          const index = Number(match[1]) - 1;
          sqliteParams.push(params ? params[index] : undefined);
        });

        if (sqliteSql.toUpperCase().includes('RETURNING')) {
          const parts = sqliteSql.split(/RETURNING/i);
          sql = parts[0];
          sqlite.run(sql, params || [], function (err) {
            if (err) return reject(err);
            sqlite.get('SELECT last_insert_rowid() as id', [], (err2, row) => {
              if (err2) return reject(err2);
              resolve({ rows: [{ id: row.id, ...params }] });
            });
          });
        } else if (sql.trim().toUpperCase().startsWith('SELECT')) {
          sqlite.all(sql, params || [], (err, rows) => {
            if (err) return reject(err);
            resolve({ rows: rows || [] });
          });
        } else {
          sqlite.run(sql, params || [], function (err) {
            if (err) return reject(err);
            resolve({ changes: this.changes });
          });
        }
      });
    },
    sqlite,
  };
}

module.exports = db;
