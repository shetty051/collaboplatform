const express = require('express');
const { getAuthors } = require('../controllers/author.controller');

const router = express.Router();

router.route('/').get(getAuthors);

module.exports = router;
