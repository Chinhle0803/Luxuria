const Reviews = require('../models/Reviews');

exports.createReview = async (req, res) => {
    const review = new Reviews(req.body);
    await review.save();
    res.status(201).send(review);
}

exports.getReviewsByProductId = async (req, res) => {
    try {
        const productId = req.params.productId;
        const reviews = await Reviews.find({ productId });
        res.status(200).send(reviews);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving reviews", error });
    }
}


