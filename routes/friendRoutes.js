const express = require('express');
const db = require('../models/database');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT f.*, u.username AS friend_username, u.avatar_initials
       FROM friends f
       JOIN users u ON u.id = CASE WHEN f.user_id = $1 THEN f.friend_id ELSE f.user_id END
       WHERE f.user_id = $1 OR f.friend_id = $1`,
      [req.user.sub]
    );
    res.json({ success: true, friends: rows });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat teman.' });
  }
});

router.post('/request', async (req, res) => {
  try {
    const { friendId } = req.body;
    const { rows } = await db.query(
      'INSERT INTO friends (user_id, friend_id, status) VALUES ($1, $2, $3) RETURNING *',
      [req.user.sub, friendId, 'pending']
    );
    res.json({ success: true, request: rows[0] });
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengirim permintaan teman.' });
  }
});

router.post('/respond', async (req, res) => {
  try {
    const { requestId, status } = req.body;
    if (!['accepted', 'blocked'].includes(status)) {
      return res.status(400).json({ error: 'Status tidak valid.' });
    }
    const { rows } = await db.query(
      'UPDATE friends SET status = $1 WHERE id = $2 AND friend_id = $3 RETURNING *',
      [status, requestId, req.user.sub]
    );
    if (!rows.length) {
      return res.status(404).json({ error: 'Permintaan teman tidak ditemukan.' });
    }
    res.json({ success: true, friend: rows[0] });
  } catch (error) {
    res.status(500).json({ error: 'Gagal merespon permintaan teman.' });
  }
});

module.exports = () => router;
