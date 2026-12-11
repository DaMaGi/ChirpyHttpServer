import { type Request, type Response } from 'express';

const PROFANITY = new Set(['kerfuffle', 'sharbert', 'fornax']);

export async function validateChirp(req: Request, res: Response) {
        try {
            res.contentType("application/json");
            if (typeof(req.body.body) !== "string") throw Error;
            let filteredBody = {cleanedBody: `${profaneFilter(req.body.body)}`};
            if (req.body.body.length > 140) res.status(400).send(`{"error": "Chirp is too long"}`);
            else res.status(200).send(res.json(filteredBody));
        }
        catch (er) {
            res.status(400).send(`{"error": "Something went wrong"}`);
        }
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
