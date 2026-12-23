const mongoose = require("mongoose");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");

const ONE_DAY_IN_SECONDS = 24 * 60 * 60;

// Reuse Mongoose's connection for sessions instead of opening a second one.
const clientPromise = new Promise((resolve) => {
    mongoose.connection.once("connected", () => resolve(mongoose.connection.getClient()));
});

module.exports = session({
    // Kept in MongoDB so a server restart doesn't log everyone out.
    store: MongoStore.create({ clientPromise, touchAfter: ONE_DAY_IN_SECONDS }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 7 * ONE_DAY_IN_SECONDS * 1000,
        httpOnly: true,
        // Stops other websites from submitting forms here as the logged-in user.
        sameSite: "lax",
        // HTTPS-only cookie on an HTTPS site, normal cookie on http://localhost.
        secure: "auto",
    },
});
