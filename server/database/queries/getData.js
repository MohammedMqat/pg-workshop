const db = require("../config/connection");

const getData = () => {
  return db.query("SELECT * FROM users");
};

module.exports = getData;
