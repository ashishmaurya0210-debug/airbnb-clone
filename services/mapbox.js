const axios = require("axios");
const ExpressError = require("../utils/ExpressError");

const GEOCODE_URL = "https://api.mapbox.com/search/geocode/v6/forward";

async function searchMapbox(query) {
    try {
        const response = await axios.get(GEOCODE_URL, {
            params: {
                q: query,
                limit: 1,
                autocomplete: false,
                access_token: process.env.MAP_TOKEN,
                // Mapbox's terms ask for `permanent: true` when results are stored, as they are here.
                // It is billed from the first request, so turn it on before running this commercially.
            },
            timeout: 10000,
        });
        return response.data.features[0];
    } catch (err) {
        // 422 means Mapbox couldn't make sense of the text, so treat it as "no result".
        if (err.response?.status === 422) return undefined;

        console.error("Mapbox geocoding failed:", err.message);
        throw new ExpressError("The map service isn't responding. Please try again in a moment.", 502);
    }
}

// Turns "Goa" + "India" into the GeoJSON point that the Listing model stores.
module.exports.geocode = async (location, country) => {
    // The country is included because many place names exist in more than one country.
    const place = await searchMapbox(`${location}, ${country}`);

    // If Mapbox recognised only the country, it didn't find the location.
    const onlyCountryMatched =
        place?.properties?.feature_type === "country" && location.toLowerCase() !== country.toLowerCase();

    if (!place || onlyCountryMatched) {
        throw new ExpressError(`We couldn't find "${location}, ${country}" on the map`, 400);
    }
    return { type: "Point", coordinates: place.geometry.coordinates };
};
