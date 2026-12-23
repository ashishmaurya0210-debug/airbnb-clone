require("./config/env");

const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const ejsMate = require("ejs-mate");
const flash = require("connect-flash");
const methodOverride = require("method-override");

const session = require("./config/session");
const passport = require("./config/passport");
const saveSession = require("./middleware/saveSession");
const setLocals = require("./middleware/locals");
const { notFound, errorHandler } = require("./middleware/errors");
const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

const app = express();
const port = process.env.PORT || 8000;

// Hosts like Render put a proxy in front of the app; this lets Express see that the visitor used HTTPS.
app.set("trust proxy", 1);

// Views and static files
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// Starting values for what setLocals fills in, so an error page still works if a request fails before that.
Object.assign(app.locals, { success: [], error: [], currUser: null });
app.use(express.static(path.join(__dirname, "public")));

// Forms: read the body, and let ?_method=PUT or ?_method=DELETE change a POST into that method
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Sessions, flash messages and login
app.use(session);
app.use(saveSession);
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
app.use(setLocals);

// Routes
app.get("/", (req, res) => res.render("home"));
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// Keep these last: unknown URLs, then every error
app.use(notFound);
app.use(errorHandler);

async function start() {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");
    app.listen(port, (err) => {
        // Express 5 reports problems such as "port already in use" here instead of throwing.
        if (err) throw err;
        console.log(`Server is running on http://localhost:${port}`);
    });
}

start().catch((err) => {
    console.error("Could not start the server:", err.message);
    process.exit(1);
});
