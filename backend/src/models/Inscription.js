const mongoose = require('mongoose');

const inscriptionSchema = new mongoose.Schema(
  {
    etudiant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Etudiant',
      required: true,
    },
    cours: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Cours',
      required: true,
    },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

inscriptionSchema.index({ etudiant: 1, cours: 1 }, { unique: true });

module.exports = mongoose.model('Inscription', inscriptionSchema);
