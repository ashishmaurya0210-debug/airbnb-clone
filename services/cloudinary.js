const cloudinary = require("cloudinary").v2;
const ExpressError = require("../utils/ExpressError");

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

const UPLOAD_OPTIONS = { folder: "wanderlust_DEV", allowed_formats: ["png", "jpg", "jpeg"] };

// Sample listings and listings without a photo use an Unsplash image with this name. It isn't in Cloudinary.
const PLACEHOLDER_NAME = "listingimage";

// Uploads an image and returns it in the { url, filename } shape that the Listing model stores.
module.exports.uploadImage = (buffer) =>
    new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(UPLOAD_OPTIONS, (err, result) => {
            if (!err) {
                return resolve({ url: result.secure_url, filename: result.public_id });
            }
            console.error("Cloudinary upload failed:", err.message);
            reject(
                err.http_code === 400
                    ? new ExpressError("That image couldn't be read. Please try a different JPG or PNG.", 400)
                    : new ExpressError("The image couldn't be uploaded. Please try again in a moment.", 502)
            );
        });
        stream.end(buffer);
    });

// A failure here only leaves an unused image behind, so it is logged and doesn't stop the request.
module.exports.deleteImage = async (filename) => {
    if (!filename || filename === PLACEHOLDER_NAME) return;
    try {
        await cloudinary.uploader.destroy(filename);
    } catch (err) {
        console.error(`Could not delete ${filename} from Cloudinary:`, err.message);
    }
};
