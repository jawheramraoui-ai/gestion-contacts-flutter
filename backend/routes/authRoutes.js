const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const router = express.Router();

// POST /api/auth/register (Inscription)
router.post('/register', async (req, res) => {
  const { nom, prenom, email, password } = req.body;

  // Validation des champs
  if (!nom || !prenom || !email || !password) {
    return res.status(400).json({ message: 'Tous les champs sont obligatoires.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères.' });
  }

  try {
    // Crypter le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `INSERT INTO users (nom, prenom, email, password) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nom.trim(), prenom.trim(), email.trim().toLowerCase(), hashedPassword], function (err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ message: 'Cet email est déjà utilisé.' });
        }
        return res.status(500).json({ message: 'Erreur serveur lors de l\'inscription.' });
      }

      res.status(201).json({
        message: 'Compte créé avec succès !',
        userId: this.lastID
      });
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur interne du serveur.' });
  }
});

// POST /api/auth/login (Connexion)
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email et mot de passe requis.' });
  }

  const sql = `SELECT * FROM users WHERE email = ?`;
  db.get(sql, [email.trim().toLowerCase()], async (err, user) => {
    if (err) {
      return res.status(500).json({ message: 'Erreur serveur.' });
    }
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    // Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    // Générer le Token JWT (valable 7 jours)
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Connexion réussie !',
      token,
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email
      }
    });
  });
});

module.exports = router;