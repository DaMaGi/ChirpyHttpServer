import express from "express";
import { handlerReadiness } from "./api/readiness.js";
import { handlerServerHitCount } from "./api/serverHitCount.js";
import { middlewareLogResponses, middlewareMetricsInc, serverHitsResetCount } from "./api/middleware.js";
import { validateChirp } from "./api/validateChirp.js";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(middlewareLogResponses);
app.use("/app", middlewareMetricsInc, express.static("./src/app"));

app.post("/admin/reset", serverHitsResetCount);
app.get("/admin/metrics", handlerServerHitCount);
app.get("/api/healthz", handlerReadiness);
app.post("/api/validate_chirp", validateChirp)


app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
