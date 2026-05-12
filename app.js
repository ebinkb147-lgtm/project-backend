const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("home page");
});
app.get("/about", (req, res) => {
  res.send("about page");
});
app.get("/contact", (req, res) => {
  res.send("contact page");
});
app.get("/email", (req, res) => {
  res.send("email   page");

});
app.get("/order", (req, res) => {
  res.send("order page");
});
app.get("/withdrawal", (req, res) => {
  res.send("withdrawal page");
});
app.get("/address", (req, res) => {
  res.send("address page");
});
app.get("/web", (req, res) => {
  res.send("web page");
});
app.get("/window", (req, res) => {
  res.send("window page");
});


app.listen(3000, () => {
  console.log("server started on http://localhost:3000  ");
});