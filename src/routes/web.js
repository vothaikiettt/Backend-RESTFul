const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Hello World");
});

router.get("/hoidanIT", (req, res) => {
  // res.send('<h1> tra loi moi nhe </h1>')
  res.render("example.ejs");
});

module.exports = router;
