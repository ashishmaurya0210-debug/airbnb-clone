// Loads .env and checks that every setting the app needs is there.
// Require this before anything else that reads process.env.
const path = require("path");

if (process.env.NODE_ENV !== "production") {
    require("dotenv").config({ path: path.join(__dirname, "../.env"), quiet: true });
}

const required = [
    "MONGO_URL",
    "SESSION_SECRET",
    "MAP_TOKEN",
    "CLOUD_NAME",
    "CLOUD_API_KEY",
    "CLOUD_API_SECRET",
];
const missing = required.filter((name) => !process.env[name]);

if (missing.length > 0) {
    console.error(`Missing environment variables: ${missing.join(", ")}. See .env.example.`);
    process.exit(1);
}
