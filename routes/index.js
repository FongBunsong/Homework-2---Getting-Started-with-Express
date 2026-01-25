const express = require("express");
const router = express.Router();

module.exports.route = (app) => {
  app.get("/", (req, res) => {
    res.status(200).render("home");
  });

  app.get("/about", (req, res) => {
    res.status(200).render("about");
  });

  app.get("/contact", (req, res) => {
    res.status(200).render("contact");
  });

  app.get("/films", (req, res) => {
    res.status(200).render("films");
  });
};