const express = require('express');
const router = express.Router();
const Message = require('../models/messageModel');

router.get('/', async (req, res) => {
  const messages = await Message.find().sort({ timestamp: 1 });
  res.json(messages);
});

router.post('/', async (req, res) => {
  const message = new Message(req.body);
  const saved = await message.save();
  res.status(201).json(saved);
});

module.exports = router;
