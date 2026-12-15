import { type Request, type Response, type NextFunction } from "express";


export class invalidChirp extends Error {
    constructor(msg: string) {
        console.error(msg);
        super(msg);
    }
}


export class URLNotFoundError extends Error {
    constructor(msg: string) {
        super(msg);
    }
}


export async function notFoundError(req: Request, res: Response, next: NextFunction) {
    const error404 = new URLNotFoundError(`The provided address, ${req.protocol}://${req.get('host')}${req.originalUrl} , couldn't be found in our servers.`);
    res.status(404).json({error: error404.message});
}


export async function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    if (err instanceof invalidChirp) {
        res.status(400).json({error: err.message});
    }
}
