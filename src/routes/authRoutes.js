const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

// públicas
router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

// protegidas
router.get('/usuarios', authMiddleware, (req, res) => {
  res.json({
    message: 'Lista de usuários',
    user: req.user
  });
});

router.post('/dados', authMiddleware, (req, res) => {
  res.json({
    message: 'Dados protegidos',
    user: req.user
  });
});

module.exports = router;