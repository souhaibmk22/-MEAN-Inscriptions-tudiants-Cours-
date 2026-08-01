const express = require('express');
const Cours = require('../models/Cours');
const Etudiant = require('../models/Etudiant');

const router = express.Router();

router.get('/students-with-courses', async (req, res) => {
  const etudiants = await Etudiant.aggregate([
    {
      $lookup: {
        from: 'inscriptions',
        localField: '_id',
        foreignField: 'etudiant',
        as: 'inscriptions',
      },
    },
    {
      $lookup: {
        from: 'cours',
        localField: 'inscriptions.cours',
        foreignField: '_id',
        as: 'cours',
      },
    },
    {
      $project: {
        nom: 1,
        email: 1,
        cours: {
          $map: {
            input: '$cours',
            as: 'coursItem',
            in: {
              _id: '$$coursItem._id',
              intitule: '$$coursItem.intitule',
              capacite: '$$coursItem.capacite',
            },
          },
        },
      },
    },
    { $sort: { nom: 1 } },
  ]);

  res.json(etudiants);
});

router.get('/courses-with-count', async (req, res) => {
  const cours = await Cours.aggregate([
    {
      $lookup: {
        from: 'inscriptions',
        localField: '_id',
        foreignField: 'cours',
        as: 'inscriptions',
      },
    },
    {
      $project: {
        intitule: 1,
        capacite: 1,
        nombreEtudiants: { $size: '$inscriptions' },
      },
    },
    { $sort: { intitule: 1 } },
  ]);

  res.json(cours);
});

router.get('/students-without-course', async (req, res) => {
  const etudiants = await Etudiant.aggregate([
    {
      $lookup: {
        from: 'inscriptions',
        localField: '_id',
        foreignField: 'etudiant',
        as: 'inscriptions',
      },
    },
    {
      $match: {
        inscriptions: { $size: 0 },
      },
    },
    {
      $project: {
        nom: 1,
        email: 1,
      },
    },
    { $sort: { nom: 1 } },
  ]);

  res.json(etudiants);
});

module.exports = router;
