const express = require('express');
const Cours = require('../models/Cours');

const router = express.Router();

router.get('/', async (req, res) => {
  const cours = await Cours.find().sort({ intitule: 1 });
  res.json(cours);
});

router.post('/', async (req, res) => {
  try {
    const cours = new Cours(req.body);
    await cours.save();
    res.status(201).json(cours);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
