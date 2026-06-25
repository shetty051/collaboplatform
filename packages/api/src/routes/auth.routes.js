const express = require('express');
const { register, login, getMe } = require('../controllers/auth.controller');
const { verifyJWT } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', verifyJWT, getMe);

module.exports = router;
