// Browsers follow a redirect as soon as its headers arrive, which can be before the session has
// reached MongoDB. Saving it first makes sure the next page can read the flash message.
module.exports = (req, res, next) => {
    const redirect = res.redirect.bind(res);

    res.redirect = (...args) => {
        req.session.save((err) => {
            if (err) return next(err);
            redirect(...args);
        });
    };
    next();
};
