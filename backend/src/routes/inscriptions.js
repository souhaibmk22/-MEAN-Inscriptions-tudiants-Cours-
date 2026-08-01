const express = require('express');
const Cours = require('../models/Cours');
const Etudiant = require('../models/Etudiant');
const Inscription = require('../models/Inscription');

const router = express.Router();

router.get('/', async (req, res) => {
  const inscriptions = await Inscription.find()
    .populate('etudiant', 'nom email')
    .populate('cours', 'intitule capacite')
    .sort({ date: -1 });

  res.json(inscriptions);
});

router.post('/', async (req, res) => {
  try {
    const { etudiant, cours, date } = req.body;

    const [student, course, existingEnrollment, enrolledCount] = await Promise.all([
      Etudiant.findById(etudiant),
      Cours.findById(cours),
      Inscription.findOne({ etudiant, cours }),
      Inscription.countDocuments({ cours }),
    ]);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if (existingEnrollment) {
      return res.status(409).json({ error: 'Student already enrolled in this course' });
    }

    if (enrolledCount >= course.capacite) {
      return res.status(400).json({ error: 'Course is already full' });
    }

    const inscription = new Inscription({ etudiant, cours, date });
    await inscription.save();
    await inscription.populate('etudiant', 'nom email');
    await inscription.populate('cours', 'intitule capacite');

    res.status(201).json(inscription);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
