const express = require('express');

module.exports = (userModel, tripModel, messageModel) => {
  const router = express.Router();

  router.post('/trips', async (req, res) => {
    const { userId, title, notes, startDate, endDate } = req.body;
    if (!userId || !title) {
      return res.status(400).json({ error: 'User ID dan judul perjalanan wajib diisi.' });
    }

    try {
      const trip = await tripModel.createTrip({ userId, title, notes, startDate, endDate });
      res.json({ success: true, trip });
    } catch (error) {
      res.status(500).json({ error: 'Gagal menyimpan trip.' });
    }
  });

  router.get('/trips/:userId', async (req, res) => {
    try {
      const trips = await tripModel.getTripsByUser(req.params.userId);
      res.json({ success: true, trips });
    } catch (error) {
      res.status(500).json({ error: 'Gagal memuat data trip.' });
    }
  });

  router.post('/messages', async (req, res) => {
    const { fromUser, toUser, message } = req.body;
    if (!fromUser || !toUser || !message) {
      return res.status(400).json({ error: 'Semua field pesan harus diisi.' });
    }

    try {
      const saved = await messageModel.sendMessage({ fromUser, toUser, message });
      res.json({ success: true, message: saved });
    } catch (error) {
      res.status(500).json({ error: 'Gagal mengirim pesan.' });
    }
  });

  router.get('/messages/:userId/:friendId', async (req, res) => {
    try {
      const messages = await messageModel.getMessagesBetweenUsers(req.params.userId, req.params.friendId);
      res.json({ success: true, messages });
    } catch (error) {
      res.status(500).json({ error: 'Gagal memuat pesan.' });
    }
  });

  return router;
};
