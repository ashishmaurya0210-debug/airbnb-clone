const mongoose = require("mongoose");
const Review = require("../models/review");

module.exports.isLoggedIn = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }

    // After login the user is sent back with a GET request, so only GET pages can be reopened.
    // For a submitted form (review, edit, delete), go back to the listing it belongs to.
    if (req.method === "GET") {
        req.session.redirectURL = req.originalUrl;
    } else if (req.listing) {
        req.session.redirectURL = `/listings/${req.listing._id}`;
    }
    req.flash("error", "You must be logged in to do that");
    res.redirect("/login");
};

// Passport starts a new session at login, so copy the saved URL before that happens.
module.exports.saveRedirectURL = (req, res, next) => {
    res.locals.redirectURL = req.session.redirectURL;
    next();
};

module.exports.isOwner = (req, res, next) => {
    if (!req.listing.owner?.equals(req.user._id)) {
        req.flash("error", "You don't have permission to change this listing");
        return res.redirect(`/listings/${req.listing._id}`);
    }
    next();
};

module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params;
    const review = mongoose.isValidObjectId(reviewId) ? await Review.findById(reviewId) : null;

    if (!review) {
        req.flash("error", "Review not found!");
        return res.redirect(`/listings/${id}`);
    }
    if (!review.author?.equals(req.user._id)) {
        req.flash("error", "You don't have permission to delete this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
};
