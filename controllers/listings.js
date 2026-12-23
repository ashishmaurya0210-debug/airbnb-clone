const Listing = require("../models/listing");
const Review = require("../models/review");
const { geocode } = require("../services/mapbox");
const { uploadImage, deleteImage } = require("../services/cloudinary");

module.exports.index = async (req, res) => {
    const listings = await Listing.find({});
    res.render("listings/index", { listings });
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new");
};

module.exports.showListing = async (req, res) => {
    await req.listing.populate([{ path: "reviews", populate: "author" }, { path: "owner" }]);
    res.render("listings/show", { listing: req.listing, mapToken: process.env.MAP_TOKEN });
};

module.exports.createListing = async (req, res) => {
    const listing = new Listing(req.body.listing);
    listing.owner = req.user._id;
    listing.geometry = await geocode(listing.location, listing.country);
    // Without a photo, the model's default image is used.
    if (req.file) {
        listing.image = await uploadImage(req.file.buffer);
    }
    await listing.save();

    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

module.exports.renderEditForm = (req, res) => {
    res.render("listings/edit", { listing: req.listing });
};

module.exports.updateListing = async (req, res) => {
    const { listing } = req;
    const oldImage = listing.image.filename;

    // Nothing is saved until every step has worked, so a failed update never leaves half the changes behind.
    listing.set(req.body.listing);
    const placeChanged = listing.isModified("location") || listing.isModified("country");
    const hasCoordinates = listing.geometry?.coordinates?.length === 2;
    if (placeChanged || !hasCoordinates) {
        listing.geometry = await geocode(listing.location, listing.country);
    }
    if (req.file) {
        listing.image = await uploadImage(req.file.buffer);
    }
    await listing.save();

    if (req.file) {
        await deleteImage(oldImage);
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyListing = async (req, res) => {
    const { listing } = req;
    await listing.deleteOne();
    await Review.deleteMany({ _id: { $in: listing.reviews } });
    await deleteImage(listing.image.filename);

    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};
