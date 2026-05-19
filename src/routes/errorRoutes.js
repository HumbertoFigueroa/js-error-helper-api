const express = require('express');
const { explainError } = require('../controllers/errorController');

const router = express.Router();

// POST /api/errors/explain
router.post('/explain', explainError);

module.exports = router;
