const express = require("express");
const reviewController = require("../controllers/reviews");
const { isLoggedIn, isReviewAuthor } = require("../middleware/auth");
const loadListing = require("../middleware/loadListing");
const { validateReview } = require("../middleware/validate");

// mergeParams makes the :id from /listings/:id/reviews available here
const router = express.Router({ mergeParams: true });

router.use(loadListing);

router.post("/", isLoggedIn, validateReview, reviewController.createReview);
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, reviewController.destroyReview);

module.exports = router;
