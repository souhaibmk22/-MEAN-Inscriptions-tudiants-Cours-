const Cours = require('./models/Cours');
const Etudiant = require('./models/Etudiant');
const Inscription = require('./models/Inscription');

async function seedDemoData() {
  const [studentCount, courseCount, enrollmentCount] = await Promise.all([
    Etudiant.countDocuments(),
    Cours.countDocuments(),
    Inscription.countDocuments(),
  ]);

  if (studentCount || courseCount || enrollmentCount) {
    return;
  }

  const etudiants = await Etudiant.insertMany([
    { nom: 'Amine Bensaid', email: 'amine@exo3.test' },
    { nom: 'Sara Khelifi', email: 'sara@exo3.test' },
    { nom: 'Lina Mansouri', email: 'lina@exo3.test' },
    { nom: 'Yacine Merabet', email: 'yacine@exo3.test' },
  ]);

  const cours = await Cours.insertMany([
    { intitule: 'Node.js avance', capacite: 3 },
    { intitule: 'Angular pratique', capacite: 2 },
    { intitule: 'MongoDB fundamentals', capacite: 4 },
  ]);

  await Inscription.insertMany([
    { etudiant: etudiants[0]._id, cours: cours[0]._id, date: new Date('2026-04-20') },
    { etudiant: etudiants[0]._id, cours: cours[2]._id, date: new Date('2026-04-21') },
    { etudiant: etudiants[1]._id, cours: cours[1]._id, date: new Date('2026-04-22') },
    { etudiant: etudiants[2]._id, cours: cours[0]._id, date: new Date('2026-04-23') },
    { etudiant: etudiants[2]._id, cours: cours[1]._id, date: new Date('2026-04-24') },
  ]);
}

module.exports = { seedDemoData };
