const express = require("express");
const getData = require("../database/queries/getData");
const postData = require("../database/queries/postData");

const router = express.Router();

router.get("/users", (req, res) => {
  getData()
    .then((result) => {
      res.json(result.rows);
    })
    .catch((error) => {
      console.log(error);
      res.status(500).json({ error: "Database query failed" });
    });
});

router.post("/create-user", (req, res) => {
  const { name, location } = req.body;
  postData(name, location)
    .then(() => {
      res.redirect("/");
    })
    .catch((error) => {
      console.log(error);
      res.status(500).json({ error: "Failed to create user" });
    });
});

module.exports = router;
