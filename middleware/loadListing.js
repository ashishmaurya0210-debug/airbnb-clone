const mongoose = require("mongoose");
const Listing = require("../models/listing");

// Finds the listing for every /listings/:id URL and puts it on req.listing.
// This is the only place that has to deal with a listing that doesn't exist.
module.exports = async (req, res, next) => {
    const { id } = req.params;
    req.listing = mongoose.isValidObjectId(id) ? await Listing.findById(id) : null;

    if (!req.listing) {
        req.flash("error", "The listing you requested doesn't exist!");
        return res.redirect("/listings");
    }
    next();
};
