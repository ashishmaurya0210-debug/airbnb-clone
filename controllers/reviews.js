const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async (req, res) => {
    const { listing } = req;
    const review = await Review.create({ ...req.body.review, author: req.user._id });
    // Changes only the reviews array. listing.save() would re-check every field and
    // fail for older listings that have no map coordinates yet.
    await Listing.updateOne({ _id: listing._id }, { $push: { reviews: review._id } });

    req.flash("success", "New Review Created!");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyReview = async (req, res) => {
    const { id, reviewId } = req.params;
    await Listing.updateOne({ _id: id }, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${id}`);
};
