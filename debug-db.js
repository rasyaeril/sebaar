const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('db/sebar.db');

// Get table schema
db.all("PRAGMA table_info(users)", (err, cols) => {
  if (err) {
    console.error('Schema error:', err);
  } else {
    console.log('Columns in users table:');
    cols.forEach(c => console.log(`  - ${c.name} (${c.type})`));
  }
  
  // Try to get users
  db.all("SELECT * FROM users LIMIT 1", (err2, rows) => {
    if (err2) {
      console.error('\nQuery error:', err2.message);
    } else {
      console.log('\nFirst user:', rows[0] || 'No users found');
    }
    db.close();
  });
});
