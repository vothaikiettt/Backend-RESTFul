// import express from 'express'
const express = require("express");
const app = express();
const port = process.env.POR || 8888;
const configViewEngine = require("./config/ViewEngine");
const hostname = "localhost";
const WebRoute = require("./routes/web");
configViewEngine(app);

app.use("/v1", WebRoute);

app.listen(port, hostname, () => {
  console.log(`Server example.ejs is running on port ${port}`);
});
