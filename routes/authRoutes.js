const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
const db = require('../models/database');

const router = express.Router();
const userModel = new UserModel(db);
const saltRounds = 12;

function createToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
}

router.post('/signup', async (req, res) => {
  const { email, username, password, full_name, bio, phone, city, country, language } = req.body;
  if (!email || !username || !password || !full_name) {
    return res.status(400).json({ error: 'Email, username, password, dan nama lengkap wajib diisi.' });
  }

  try {
    const passwordHash = await bcrypt.hash(password, saltRounds);
    const user = await userModel.createUser({
      email,
      username,
      passwordHash,
      fullName: full_name,
      bio,
      phone,
      city,
      country,
      language,
    });
    const token = createToken(user);
    res.json({ success: true, user, token, refreshToken: `${token}.refresh` });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email atau username sudah digunakan.' });
    }
    res.status(500).json({ error: 'Terjadi kesalahan server.' });
  }
});

router.post('/login', async (req, res) => {
  const { identifier, password } = req.body;
  if (!identifier || !password) {
    return res.status(400).json({ error: 'Identifier dan password wajib diisi.' });
  }

  try {
    const user = await userModel.findByEmailOrUsername(identifier);
    if (!user) {
      return res.status(401).json({ error: 'Akun tidak ditemukan.' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Email atau password salah.' });
    }

    await userModel.setLastLogin(user.id);
    const token = createToken(user);
    const sanitized = await userModel.getById(user.id);
    res.json({ success: true, user: sanitized, token, refreshToken: `${token}.refresh` });
  } catch (error) {
    res.status(500).json({ error: 'Terjadi kesalahan server.' });
  }
});

router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(400).json({ error: 'Refresh token dibutuhkan.' });
  }

  try {
    const payload = jwt.verify(refreshToken.replace('.refresh', ''), process.env.JWT_SECRET);
    const token = jwt.sign({ sub: payload.sub, email: payload.email, username: payload.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token, refreshToken: `${token}.refresh` });
  } catch (error) {
    res.status(401).json({ error: 'Refresh token tidak valid.' });
  }
});

module.exports = () => router;
