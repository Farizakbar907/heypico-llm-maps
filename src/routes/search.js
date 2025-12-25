const express = require("express");
const { extractIntent } = require("../services/llmService");
const { searchPlaces } = require("../services/mapsService");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { query } = req.body;

    const intent = await extractIntent(query);
    const places = await searchPlaces(intent.type, intent.location);

    res.json({ intent, places });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;