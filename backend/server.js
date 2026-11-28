require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/database'); // Initialise la base SQLite

const authRoutes = require('./routes/authRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.json({ message: '🚀 API Gestion de Contacts est en ligne !' });
});

// Routes principales
app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);

// Démarrage du serveur (0.0.0.0 permet l'accès depuis l'émulateur ou téléphone réel)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});