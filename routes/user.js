const express = require("express");
const passport = require("passport");
const userController = require("../controllers/users");
const { saveRedirectURL } = require("../middleware/auth");
const { validateSignup } = require("../middleware/validate");

const router = express.Router();

router
    .route("/signup")
    .get(userController.renderSignupForm)
    .post(validateSignup, userController.signup);

router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(
        saveRedirectURL,
        passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }),
        userController.login
    );

router.get("/logout", userController.logout);

module.exports = router;
