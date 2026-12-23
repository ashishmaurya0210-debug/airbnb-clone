// Fills the database with the sample listings. Sign up in the app first, then:
//
//   npm run seed <username>          add the samples, owned by that user
//   npm run seed <username> reset    delete ALL listings and reviews first
require("../config/env");

const mongoose = require("mongoose");
const Listing = require("../models/listing");
const Review = require("../models/review");
const User = require("../models/user");
const { data } = require("./data");

async function seed() {
    const [username, option] = process.argv.slice(2);
    const reset = option === "reset";

    if (!username) {
        throw new Error("Say who should own the sample listings: npm run seed <username>");
    }

    await mongoose.connect(process.env.MONGO_URL);

    const owner = await User.findOne({ username });
    if (!owner) {
        throw new Error(`There is no user called "${username}". Sign up in the app first.`);
    }

    const existing = await Listing.countDocuments();
    if (existing > 0 && !reset) {
        throw new Error(`The database already contains listings (${existing}). To delete them all first: npm run seed ${username} reset`);
    }

    // Check the sample data before deleting anything, so a mistake in it can't leave the database empty.
    const listings = data.map((listing) => new Listing({ ...listing, owner: owner._id }));
    await Promise.all(listings.map((listing) => listing.validate()));

    if (reset) {
        await Listing.deleteMany({});
        await Review.deleteMany({});
    }
    await Listing.insertMany(listings);
    console.log(`Added ${listings.length} sample listings owned by ${username}`);
}

seed()
    .catch((err) => {
        console.error(err.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
