const express = require("express");
const getData = require("../database/queries/getData");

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

module.exports = router;
