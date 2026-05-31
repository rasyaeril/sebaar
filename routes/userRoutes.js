const express = require('express');
const UserModel = require('../models/userModel');
const db = require('../models/database');

const router = express.Router();
const userModel = new UserModel(db);

router.get('/me', async (req, res) => {
  try {
    const user = await userModel.getById(req.user.sub);
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat profil.' });
  }
});

router.patch('/me', async (req, res) => {
  try {
    const user = await userModel.updateProfile(req.user.sub, req.body);
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memperbarui profil.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await userModel.getById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat profil.' });
  }
});

module.exports = () => router;
