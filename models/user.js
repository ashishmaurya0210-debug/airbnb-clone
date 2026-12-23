const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;
const { Schema } = mongoose;

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
});

// Adds username, a hashed password, and the methods Passport uses to check them
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
