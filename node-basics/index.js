const express = require("express");
const homeRouter = require("./routes/home.routes");
const apiRouter = require("./routes/api.routes");
const pathRouter = require("./routes/path.routes");
const userRouter = require("./routes/user.routes");
const sequelize = require("./config/database/db-config");
const db = require("./models");
const app = express();
const port = 3000;

app.use(express.json());

app.use("/home", homeRouter);
app.use("/api", apiRouter);
app.use("/path", pathRouter);
app.use("/user", userRouter);




(async () => {
  try {
    await db.sequelize.authenticate();
    console.log("Database connection established");

    await db.sequelize.sync();
    console.log("Models synced");

    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Unable to start application:", error);
  }
})();
