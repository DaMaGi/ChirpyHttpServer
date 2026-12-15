import { type Request, type Response } from "express";
import { invalidChirp } from "./errorHandler.js";

const PROFANITY = new Set(['kerfuffle', 'sharbert', 'fornax']);

export async function validateChirp(req: Request, res: Response) {
            if (typeof(req.body.body) !== "string") {
                console.log("Error: The content received is not a string")
                throw new invalidChirp("Error: The content received is not a string");
            }
            let filteredBody = {cleanedBody: `${profaneFilter(req.body.body)}`};
            if (filteredBody.cleanedBody.length > 140) {
                throw new invalidChirp("Chirp is too long. Max length is 140");
            }
            else res.status(200).send(res.json(filteredBody));
}


function profaneFilter(strToFilter: string): string {
    const strArray = strToFilter.split(" ");
    for (let i = 0; i < strArray.length; i++) {
        if (PROFANITY.has(strArray[i].toLowerCase())) {
            strArray[i] = '****';
        }
    }
    return strArray.join(" ");
}
