const axios = require("axios");
const { buildPrompt } = require("../utils/promptBuilder");

async function extractIntent(query) {
	try {
		const response = await axios.post(
    "http://localhost:11434/api/generate",
    {
      model: "llama3",
      prompt: buildPrompt(query),
      stream: false
    },
	{timeout: 3000}
  );

  return JSON.parse(response.data.response);
  } catch (error) {
	  return {
		  type: "restaurant",
		  Location: "Jakarta"
	  };
  }
}

module.exports = { extractIntent };