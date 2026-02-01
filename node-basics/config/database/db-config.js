module.exports = {
  host: "localhost",
  user: "root",
  password: "Harishraj@121",
  database: "nodejs",
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};
