const express = require('express');
const router = express.Router();
const scraperController = require('../controllers/scraperController');

// Creamos el endpoint GET /api/scrape
router.get('/scrape', scraperController.getScrapedData);

module.exports = router;