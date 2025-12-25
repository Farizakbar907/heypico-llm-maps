const axios = require("axios");

async function searchPlaces(type, location) {
  const response = await axios.get(
    "https://maps.googleapis.com/maps/api/place/textsearch/json",
    {
      params: {
        query: `${type} in ${location}`,
        key: process.env.GOOGLE_MAPS_API_KEY
      }
    }
  );

  return response.data.results.slice(0, 5).map(place => ({
    name: place.name,
    address: place.formatted_address,
    mapLink: `https://www.google.com/maps/search/?api=1&query=${place.geometry.location.lat},${place.geometry.location.lng}`
  }));
}

module.exports = { searchPlaces };