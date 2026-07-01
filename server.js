const express = require("express");
const morgan = require("morgan");
const userRoutes = require("./Routes/userRoutes");
const logger = require("./Middleware/logger");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(logger);

app.use("/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

app.listen(PORT, () => {
    console.log("Server running on http://localhost:3000");
});