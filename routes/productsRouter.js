const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');

router.post('/add', ProductController.save.bind(ProductController));
router.get('/list', ProductController.dashboard.bind(ProductController));

module.exports = router;
