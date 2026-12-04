import express from "express";
import { handlerReadiness } from "./app/readiness.js";
import { middlewareLogResponses } from "./app/middleware.js";


const app = express();
const PORT = 8080;

app.use(middlewareLogResponses);
app.use("/app", express.static("./src/app"));

app.get("/healthz", handlerReadiness);


app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
