const express = require('express');
const { getDashboardStats } = require('../controllers/analytics.controller');
const { verifyJWT } = require('../middleware/auth');

const router = express.Router();

router.use(verifyJWT);

router.route('/dashboard')
  .get(getDashboardStats);

module.exports = router;
