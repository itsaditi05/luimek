const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;
const cors = require("cors");

app.use(
  cors({
    origin: "*", // abhi allow all (later restrict kar denge)
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);


app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
