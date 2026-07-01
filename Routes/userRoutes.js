const express = require("express");
const router = express.Router();

// ✅ ALWAYS put specific routes FIRST
router.get("/search", (req, res) => {
    res.json({
        type: "Query",
        data: req.query
    });
});

// ✅ PARAMS route AFTER
router.get("/:id", (req, res) => {
    res.json({
        type: "Params",
        id: req.params.id
    });
});

// POST route
router.post("/create", (req, res) => {
    res.json({
        type: "Body",
        data: req.body
    });
});

module.exports = router;