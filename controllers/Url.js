import { nanoid } from "nanoid";
import UrlModel from "../models/Url.js";

export async function generateShortUrl(req, res) {
    try {
        const { originalUrl } = req.body;
        if (!originalUrl) return res.status(400).send({ message: "long URL is required" });

        if( !isValidUrl(originalUrl) ) {
            return res.status(400).send({ message: "URL is not valid" });
        }

        const shortId = nanoid(10);

        // SAVE IT TO DB
        const dataToSave = new UrlModel({ originalUrl, shortId });
        await dataToSave.save();

        res.status(201).send({ shortUrl: `${req.protocol}://${req.get("host")}/${shortId}` }); 

    } catch(error) {
        res.status(500).send({
            message: "There is some error. Please come back later.",
            errString: error.message,
        });
    }
}

export async function redirectToUrl(req, res) {
    try{
        const { shortId } = req.params;

        // if url doesn't have short id
        if (!shortId) return res.status(400).send({ message: "Short ID is required" });

        // find the original url associated with the short id
        const url = await UrlModel.findOne({ shortId: shortId });

        if(url){
            return res.redirect(url.originalUrl);
        }
        else{
            return res.status(404).send({ message: "No URL found"});
        }
    } catch(error) {
        return res.status(500).send({ message: "There is some error. Please come back later", errString: error.message });
    }
}