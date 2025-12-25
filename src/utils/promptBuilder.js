function buildPrompt(userQuery) {
  return `
Extract place type and location from the user query.
Respond ONLY in JSON with keys: type, location.

User query: "${userQuery}"
`;
}

module.exports = { buildPrompt };