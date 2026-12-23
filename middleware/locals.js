// Values that every view can use: flash messages and the logged-in user.
module.exports = (req, res, next) => {
    // req.flash() writes to the session even when there is nothing to read,
    // which would create a session for every visitor.
    const { success = [], error = [] } = req.session.flash ? req.flash() : {};

    res.locals.success = success;
    res.locals.error = error;
    res.locals.currUser = req.user;
    next();
};
