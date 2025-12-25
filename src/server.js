const express = require("express");
const dotenv = require("dotenv");
const searchRoute = require("./routes/search");

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/search", searchRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});