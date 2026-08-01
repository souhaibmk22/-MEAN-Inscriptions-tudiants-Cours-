const express = require('express');
const Etudiant = require('../models/Etudiant');
const Inscription = require('../models/Inscription');

const router = express.Router();

router.get('/', async (req, res) => {
  const etudiants = await Etudiant.find().sort({ nom: 1 });
  res.json(etudiants);
});

router.post('/', async (req, res) => {
  try {
    const etudiant = new Etudiant(req.body);
    await etudiant.save();
    res.status(201).json(etudiant);
  } catch (error) {
    const status = error.code === 11000 ? 409 : 400;
    res.status(status).json({ error: error.code === 11000 ? 'Email already exists' : error.message });
  }
});

router.delete('/:id/with-inscriptions', async (req, res) => {
  try {
    const etudiant = await Etudiant.findById(req.params.id);

    if (!etudiant) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const deletedInscriptions = await Inscription.deleteMany({ etudiant: etudiant._id });
    await etudiant.deleteOne();

    res.json({
      message: 'Student and enrollments deleted',
      deletedEnrollments: deletedInscriptions.deletedCount,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
