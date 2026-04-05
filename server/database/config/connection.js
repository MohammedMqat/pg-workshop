  const { Pool } = require("pg");
    require("env2")("./config.env");
      const db = new Pool({
    connectionString: process.env.DB_URL
  });
    module.exports = db;