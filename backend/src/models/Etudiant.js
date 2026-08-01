const mongoose = require('mongoose');

const etudiantSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Etudiant', etudiantSchema);
