const express = require('express');
const MessageModel = require('../models/messageModel');
const db = require('../models/database');

const router = express.Router();
const messageModel = new MessageModel(db);

router.get('/conversations', async (req, res) => {
  try {
    const conversations = await messageModel.getConversations(req.user.sub);
    res.json({ success: true, conversations });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat percakapan.' });
  }
});

router.get('/conversation/:friendId', async (req, res) => {
  try {
    const conversation = await messageModel.getConversation(req.user.sub, req.params.friendId);
    res.json({ success: true, conversation });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memuat pesan.' });
  }
});

router.post('/send', async (req, res) => {
  try {
    const { receiverId, text, mediaUrl } = req.body;
    const message = await messageModel.sendMessage({ senderId: req.user.sub, receiverId, text, mediaUrl });
    res.json({ success: true, message });
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengirim pesan.' });
  }
});

router.patch('/read', async (req, res) => {
  try {
    const { messageIds } = req.body;
    await messageModel.markRead(messageIds);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menandai pesan telah dibaca.' });
  }
});

module.exports = () => router;
