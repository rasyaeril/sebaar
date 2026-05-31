const express = require('express');
const TripModel = require('../models/tripModel');
const db = require('../models/database');

const router = express.Router();
const tripModel = new TripModel(db);

router.get('/', async (req, res) => {
  try {
    const status = req.query.status;
    const trips = await tripModel.getTripsByUser(req.user.sub, status);
    const counts = await tripModel.countTripsByStatus(req.user.sub);
    res.json({ success: true, trips, counts });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat trip.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const trip = await tripModel.createTrip({ userId: req.user.sub, ...req.body });
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ error: 'Gagal membuat trip.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const trip = await tripModel.getTripById(req.params.id);
    if (!trip) {
      return res.status(404).json({ error: 'Trip tidak ditemukan.' });
    }
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat trip.' });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const trip = await tripModel.updateTrip(req.params.id, req.body);
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memperbarui trip.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await tripModel.deleteTrip(req.params.id);
    res.json({ success: true, message: 'Trip dihapus.' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghapus trip.' });
  }
});

module.exports = () => router;
