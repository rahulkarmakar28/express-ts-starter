import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { logger } from "../config/logger.config.js";

export const validateRequestBody = (schema: z.ZodSchema) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            logger.info("Validating request body");
            await schema.parseAsync(req.body);
            logger.info("Request body is valid");
            next();
        } catch (error) {
            logger.error("Request body is invalid");
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                error,
            });
        }
    };
};

export const validateQueryParams = (schema: z.ZodSchema) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            logger.info("Validating request query");
            await schema.parseAsync(req.query);
            logger.info("Request query is valid");
            next();
        } catch (error) {
            logger.error("Request query is invalid");
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                error,
            });
        }
    };
};

export const validatePathParams = (schema: z.ZodSchema) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            logger.info("Validating request params");
            await schema.parseAsync(req.params);
            logger.info("Request params are valid");
            next();
        } catch (error) {
            logger.error("Request params are invalid");
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                error,
            });
        }
    };
};
