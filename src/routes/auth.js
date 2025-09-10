const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const USER = process.env.ADMIN_USER || 'admin';
  const PASS = process.env.ADMIN_PASS || 'password';

  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  if (username !== USER || password !== PASS) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ username }, process.env.JWT_SECRET || 'shhh-secret', { expiresIn: '2h' });
  res.json({ token });
});

module.exports = router;
