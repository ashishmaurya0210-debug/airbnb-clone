const Joi = require("joi");
const ExpressError = require("../utils/ExpressError");

const text = Joi.string().trim().required();

const listingSchema = Joi.object({
    listing: Joi.object({
        title: text,
        description: text,
        price: Joi.number().min(0).required(),
        location: text,
        country: text,
    }).required(),
});

const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number()
            .integer()
            .min(1)
            .max(5)
            .required()
            .messages({ "number.min": "Please pick a star rating" }),
        comments: text,
    }).required(),
});

const signupSchema = Joi.object({
    username: text,
    email: text.email(),
    password: Joi.string().required(),
});

// Turns a schema into middleware that rejects a bad form with a 400 and lists everything wrong with it.
const validate = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body ?? {}, {
        abortEarly: false,
        errors: { label: "key", wrap: { label: false } },
    });
    if (error) {
        throw new ExpressError(error.details.map((detail) => detail.message).join(", "), 400);
    }
    req.body = value;
    next();
};

module.exports.validateListing = validate(listingSchema);
module.exports.validateReview = validate(reviewSchema);
module.exports.validateSignup = validate(signupSchema);
