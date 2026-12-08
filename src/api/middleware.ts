import type { Request, Response, NextFunction } from "express";
import { config } from "../config.js";


export async function middlewareLogResponses(req: Request, res: Response, next: NextFunction) {
    res.on("finish", () => {
        const status = res.statusCode;
        if (status >= 300) {
            console.log(`[NON-OK] ${req.method} ${req.url} - Status: ${status} `);
        }

    });
    next();
}


export async function middlewareMetricsInc(req: Request, res: Response, next: NextFunction) {
    config.fileserverHits += 1;
    next();
}


export async function serverHitsResetCount(req: Request, res: Response, next: NextFunction) {
    config.fileserverHits = 0;
    res.write("Hits reset to zero");
    res.end();
    next();
}