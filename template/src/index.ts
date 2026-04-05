import express from "express";
import cors from "cors";
import { serverConfig } from "./config/env.config.js";
import { logger } from "./config/logger.config.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";
import router from "./routers/index.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api", router);


app.use(globalErrorHandler);

const { PORT } = serverConfig;
app.listen(PORT, () => {
    logger.success(`Server is running on port: ${PORT}`);
});
