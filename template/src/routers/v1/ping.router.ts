import { Router } from "express";
import pingController from "../../controllers/ping.controller.js";
import { asyncHandler } from "../../util/asyncHandler.js";


const pingRouter = Router();

pingRouter.get("/", asyncHandler(pingController.ping));

export default pingRouter;