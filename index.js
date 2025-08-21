import express from "express";
import "dotenv/config";
import connectToDB from "./config/db.js";
import urlRouter from "./routes/url.js";
import { redirectToUrl } from "./controllers/Url.js";
import cors from "cors";

const app = express();
const PORT = process.env.PORT;

//CONNECT DB
connectToDB();

app.use(express.json());
app.use(cors());

// API ROUTES
app.use("/api/url", urlRouter);
app.get("/:shortId", redirectToUrl);

app.listen(PORT, () => console.log("Server started at port " + PORT));
