const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const urls = {};
const logs = [];

app.use(express.json());

app.use((req, res, next) => {

    logs.push({
        method: req.method,
        url: req.url,
        timestamp: new Date()
    });

    next();

});
app.post("/register", (req, res) => {

    const { name, email } = req.body;

    console.log("Name:", name);
    console.log("Email:", email);

    const clientID = "client123";
    const clientSecret = "secret123";

    res.json({
        clientID,
        clientSecret
    });

});
app.post("/login", (req, res) => {

    const { clientID, clientSecret } = req.body;

    console.log("Login Attempt");
    console.log(clientID);
    console.log(clientSecret);

    if (
        clientID === "client123" &&
        clientSecret === "secret123"
    ) {

        return res.json({
            token: "TOKEN123"
        });
    }

    res.status(401).json({
        message: "Invalid Credentials"
    });

});
app.get("/profile", (req, res) => {

    const token = req.headers.authorization;

    console.log("Received Token:", token);

    if(token !== "Bearer TOKEN123"){
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    res.json({
        name: "Sai Dinesh",
        role: "Full Stack Developer"
    });

});
app.post("/shorturls", (req, res) => {

    const { url, validity, shortcode } = req.body;
if (!url) {
    return res.status(400).json({
        message: "URL is required"
    });
}
if (!validity || validity <= 0) {
    return res.status(400).json({
        message: "Validity must be greater than 0"
    });
}

    const finalShortcode =
        shortcode ||
        Math.random().toString(36).substring(2, 8);

    const createdAt = new Date();

    const expiryTime = new Date(
        createdAt.getTime() + validity * 60 * 1000
    );

    urls[finalShortcode] = {
        originalURL: url,
        clickCount: 0,
        createdAt,
        expiryTime
    };

    res.status(201).json({
        shortLink: `http://localhost:3000/${finalShortcode}`,
        expiresAt: expiryTime
    });

});

app.get("/shorturls/:shortcode", (req, res) => {

    const { shortcode } = req.params;

    const urlData = urls[shortcode];

    if (!urlData) {
        return res.status(404).json({
            message: "Shortcode not found"
        });
    }

    res.json({
        originalURL: urlData.originalURL,
        clickCount: urlData.clickCount,
        createdAt: urlData.createdAt,
        expiryTime: urlData.expiryTime
    });

});
app.get("/logs", (req, res) => {

    res.json(logs);

});
app.get("/:shortcode", (req, res) => {

    const { shortcode } = req.params;

    const urlData = urls[shortcode];

    // URL never existed
    if (!urlData) {
        return res.status(404).json({
            message: "Shortcode not found"
        });
    }

    // URL expired
    if (new Date() > urlData.expiryTime) {
        return res.status(410).json({
            message: "Link Expired"
        });
    }

    // Count click
    urlData.clickCount++;

    console.log("Clicks:", urlData.clickCount);

    // Redirect user
    res.redirect(urlData.originalURL);
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});