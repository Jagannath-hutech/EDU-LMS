const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const inactivityMiddleware = require('../middleware/inactivityMiddleware');

router.post('/login', authController.login);
router.post('/logout', authController.logout); // Logout is often simple
router.get('/me', authMiddleware, inactivityMiddleware, authController.me);

module.exports = router;
