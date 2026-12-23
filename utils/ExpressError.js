// An error whose message is written for the user, so the error page may show it.
class ExpressError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.expose = true;
    }
}

module.exports = ExpressError;
