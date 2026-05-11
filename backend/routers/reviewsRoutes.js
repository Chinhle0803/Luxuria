const express = require('express');
const router = express.Router();
const ReviewsController = require('../controllers/reviewsController');

router.post('/', ReviewsController.createReview);
router.get('/product/:productId', ReviewsController.getReviewsByProductId);

module.exports = router;
