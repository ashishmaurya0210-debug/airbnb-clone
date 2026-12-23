const multer = require("multer");
const ExpressError = require("../utils/ExpressError");

const MAX_SIZE_MB = 10;
const ALLOWED_TYPES = ["image/jpeg", "image/png"];

// The image stays in memory here. The controller sends it to Cloudinary only after the rest
// of the form is known to be valid, so rejected forms never leave unused images behind.
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_SIZE_MB * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!ALLOWED_TYPES.includes(file.mimetype)) {
            return cb(new ExpressError("Please upload a JPG or PNG image", 400));
        }
        cb(null, true);
    },
}).single("listing[image]");

module.exports = (req, res, next) => {
    upload(req, res, (err) => {
        if (err?.code === "LIMIT_FILE_SIZE") {
            return next(new ExpressError(`The image must be smaller than ${MAX_SIZE_MB} MB`, 413));
        }
        next(err);
    });
};
