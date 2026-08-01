const mongoose = require('mongoose');

const coursSchema = new mongoose.Schema(
  {
    intitule: { type: String, required: true, trim: true },
    capacite: { type: Number, required: true, min: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cours', coursSchema);
