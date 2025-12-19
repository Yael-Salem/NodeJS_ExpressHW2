/*
שמות מגישים: יאיל סאלם וליאון מברין
 */
const express = require("express");
const app = express();
const port = 3000;

// Logger middleware
const logger = (req, res, next) => {
  const method = req.method;
  const url = req.url;

  // Object used to get the current date and time
  const date = new Date();

  // Getting the current date and creating a string in the following format: DD/MM/YYYY
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  const dateStr = day + "/" + month + "/" + year;

  // Getting the time of the request and creating a string in the following format: Hour:Minutes:Seconds
  const hour = date.getHours();
  const mins = date.getMinutes();
  const seconds = date.getSeconds();

  const timeStr = hour + ":" + mins + ":" + seconds;

  console.log(method, url, dateStr, timeStr);

  next();
};

// Validator middleware
const validator = (req, res, next) => {
  const { role } = req.params;

  if (role == "admin")
    res.status(200).send("<h1>Welcome to the admin page</h1>");
  else res.status(403).send("<h1>Access Denied</h1>");
};

app.use(logger);
app.use("/admin{/:role}", validator);

// Home page
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to the home page!</h1>");
});

// Public page
app.get("/public", (req, res) => {
  res.status(200).send("<h1>This is a public page</h1>");
});

app.listen(port, () => {
  console.log(`Running on port ${port}`);
});
