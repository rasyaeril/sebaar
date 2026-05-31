const express = require('express');
const path = require('path');

module.exports = () => {
  const router = express.Router();
  const publicDir = path.join(__dirname, '..', 'public');

  router.get(['/', '/language', '/language.html'], (req, res) => {
    res.sendFile(path.join(publicDir, 'language.html'));
  });
  router.get('/login', (req, res) => {
    res.sendFile(path.join(publicDir, 'login.html'));
  });
  router.get('/signup', (req, res) => {
    res.sendFile(path.join(publicDir, 'signup.html'));
  });
  router.get('/home', (req, res) => {
    res.sendFile(path.join(publicDir, 'home.html'));
  });
  router.get('/direct-message', (req, res) => {
    res.sendFile(path.join(publicDir, 'direct-message.html'));
  });
  router.get('/trips', (req, res) => {
    res.sendFile(path.join(publicDir, 'trips.html'));
  });

  return router;
};
