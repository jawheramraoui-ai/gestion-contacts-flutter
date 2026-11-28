const express = require('express');
const db = require('../config/database');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Toutes les routes ici nécessitent un Token valide
router.use(authMiddleware);

// GET /api/contacts (Lister les contacts de l'utilisateur connecté)
router.get('/', (req, res) => {
  const sql = `SELECT * FROM contacts WHERE user_id = ? ORDER BY prenom ASC, nom ASC`;
  db.all(sql, [req.user.id], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Erreur lors de la récupération des contacts.' });
    }
    res.status(200).json(rows);
  });
});

// POST /api/contacts (Ajouter un contact)
router.post('/', (req, res) => {
  const { nom, prenom, telephone, email } = req.body;

  if (!nom || !prenom || !telephone) {
    return res.status(400).json({ message: 'Nom, prénom et téléphone sont obligatoires.' });
  }

  const sql = `INSERT INTO contacts (nom, prenom, telephone, email, user_id) VALUES (?, ?, ?, ?, ?)`;
  db.run(
    sql,
    [nom.trim(), prenom.trim(), telephone.trim(), email ? email.trim() : null, req.user.id],
    function (err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ message: 'Ce numéro de téléphone existe déjà dans vos contacts.' });
        }
        return res.status(500).json({ message: 'Erreur lors de l\'ajout du contact.' });
      }

      res.status(201).json({
        id: this.lastID,
        nom: nom.trim(),
        prenom: prenom.trim(),
        telephone: telephone.trim(),
        email: email ? email.trim() : null,
        user_id: req.user.id
      });
    }
  );
});

// PUT /api/contacts/:id (Modifier un contact)
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { nom, prenom, telephone, email } = req.body;

  if (!nom || !prenom || !telephone) {
    return res.status(400).json({ message: 'Nom, prénom et téléphone sont obligatoires.' });
  }

  const sql = `
    UPDATE contacts 
    SET nom = ?, prenom = ?, telephone = ?, email = ? 
    WHERE id = ? AND user_id = ?
  `;
  db.run(
    sql,
    [nom.trim(), prenom.trim(), telephone.trim(), email ? email.trim() : null, id, req.user.id],
    function (err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ message: 'Ce numéro de téléphone est déjà utilisé par un autre contact.' });
        }
        return res.status(500).json({ message: 'Erreur lors de la modification.' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Contact non trouvé.' });
      }
      res.status(200).json({ message: 'Contact modifié avec succès.' });
    }
  );
});

// DELETE /api/contacts/:id (Supprimer un contact)
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM contacts WHERE id = ? AND user_id = ?`;
  db.run(sql, [id, req.user.id], function (err) {
    if (err) {
      return res.status(500).json({ message: 'Erreur lors de la suppression.' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Contact non trouvé.' });
    }
    res.status(200).json({ message: 'Contact supprimé avec succès.' });
  });
});

module.exports = router;