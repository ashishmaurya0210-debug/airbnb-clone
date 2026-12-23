const User = require("../models/user");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup");
};

module.exports.signup = async (req, res, next) => {
    const { username, email, password } = req.body;
    let user;
    try {
        user = await User.register(new User({ username, email }), password);
    } catch (err) {
        if (err.name !== "UserExistsError") throw err;
        req.flash("error", err.message);
        return res.redirect("/signup");
    }

    req.login(user, (err) => {
        if (err) return next(err);
        req.flash("success", "Welcome to Wanderlust");
        res.redirect("/listings");
    });
};

module.exports.renderLoginForm = (req, res) => {
    res.render("users/login");
};

module.exports.login = (req, res) => {
    req.flash("success", "Welcome back to Wanderlust");
    res.redirect(res.locals.redirectURL || "/listings");
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.flash("success", "You are logged out");
        res.redirect("/listings");
    });
};
