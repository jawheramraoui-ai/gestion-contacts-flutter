const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // Récupérer le header Authorization: "Bearer <TOKEN>"
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Accès refusé. Token manquant.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Contient { id, email }
    next(); // Passer à la route suivante
  } catch (error) {
    return res.status(403).json({ message: 'Token invalide ou expiré.' });
  }
};

module.exports = authMiddleware;