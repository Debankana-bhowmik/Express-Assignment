const logger = (req, res, next) => {
    console.log("========== REQUEST ==========");
    console.log("URL:", req.url);
    console.log("METHOD:", req.method);
    console.log("TIME:", new Date().toLocaleString());
    console.log("IP:", req.ip);
    console.log("=============================");

    next();
};

module.exports = logger;