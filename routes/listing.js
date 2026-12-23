const express = require("express");
const listingController = require("../controllers/listings");
const { isLoggedIn, isOwner } = require("../middleware/auth");
const loadListing = require("../middleware/loadListing");
const uploadImage = require("../middleware/upload");
const { validateListing } = require("../middleware/validate");

const router = express.Router();

// Runs first for every route below that has :id
router.param("id", loadListing);

// uploadImage also reads the text fields of the form, so it has to come before validateListing.
router
    .route("/")
    .get(listingController.index)
    .post(isLoggedIn, uploadImage, validateListing, listingController.createListing);

router.get("/new", isLoggedIn, listingController.renderNewForm);

router
    .route("/:id")
    .get(listingController.showListing)
    .put(isLoggedIn, isOwner, uploadImage, validateListing, listingController.updateListing)
    .delete(isLoggedIn, isOwner, listingController.destroyListing);

router.get("/:id/edit", isLoggedIn, isOwner, listingController.renderEditForm);

module.exports = router;
