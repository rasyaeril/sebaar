const express = require('express');
const db = require('../models/database');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC', [req.user.sub]);
    res.json({ success: true, notifications: rows });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat notifikasi.' });
  }
});

router.patch('/read/:id', async (req, res) => {
  try {
    await db.query('UPDATE notifications SET is_read = true WHERE id = $1 AND user_id = $2', [req.params.id, req.user.sub]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menandai notifikasi.' });
  }
});

module.exports = () => router;
