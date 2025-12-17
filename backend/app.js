import express from "express";
import LoggerUtils from "./src/utils/logger.utils.js";
import routes from "./src/routes/index.js";
import GlobalMiddlewares from "./src/middlewares/global.middlewares.js";
import DbConnection from "./src/config/db.js";
import config from "./src/config/index.js";
import path from "path";

// Initialization:
const app = express();

// Serve React static files from the "dist" directory
app.use(express.static(path.join(process.cwd(), "dist")));

// Databse Connection:
DbConnection.connectMongo();

// Global Middlwares
app.use(GlobalMiddlewares.middlewares);

// Routes:
app.use(routes);

//Error Handler
app.use([GlobalMiddlewares.error]);

// Serve React Static Files
app.get("*", (req, res) => {
  res.sendFile(path.join(process.cwd(), "dist", "index.html"));
});

// Server:
app.listen(config.port, () =>
  LoggerUtils.infoLogger.info(`Server listening on port ${config.port}`),
);
