require('dotenv').config();

const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const { seedDemoData } = require('./seed');
const coursRouter = require('./routes/cours');
const dashboardRouter = require('./routes/dashboard');
const etudiantsRouter = require('./routes/etudiants');
const inscriptionsRouter = require('./routes/inscriptions');

const app = express();
const PORT = process.env.PORT || 3003;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://localhost:27017/inscriptionsdb';

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/etudiants', etudiantsRouter);
app.use('/api/cours', coursRouter);
app.use('/api/inscriptions', inscriptionsRouter);
app.use('/api/dashboard', dashboardRouter);

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    await seedDemoData();

    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  });
