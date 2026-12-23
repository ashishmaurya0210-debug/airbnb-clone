const ExpressError = require("../utils/ExpressError");

module.exports.notFound = (req, res) => {
    throw new ExpressError("Page not found", 404);
};

module.exports.errorHandler = (err, req, res, next) => {
    // Part of the page has already been sent, so an error page can't be. Let Express close the connection.
    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || err.status || 500;
    if (statusCode >= 500) {
        console.error(err);
    }

    // Unexpected errors can contain file paths or database details, so those stay in the server log.
    const message = err.expose ? err.message : "Something went wrong. Please try again.";
    res.status(statusCode).render("error", { statusCode, message });
};
