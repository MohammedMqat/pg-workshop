  const db = require("../config/connection");

const postData = (name,location) => {
  return db.query("INSERT INTO users (name, location) VALUES ($1, $2)",
     [name, location]);};

module.exports = postData;
