import type { Request, Response } from "express";
import { logger } from "../config/logger.config.js";

class PingController {
    async ping(req: Request, res: Response): Promise<Response> {
        logger.info("Request hit");
        return res.status(200).json({
            success: true,
            message: "Ping to server",
        });
    }
}

export default new PingController();