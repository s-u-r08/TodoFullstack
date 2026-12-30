
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const taskRoutes = require("./routes/task.routes");

const {
    errorHandler,
    notFound
} = require("./middlewares/error.middleware");

const app = express();

app.use(helmet());


const allowedOrigins = (
    process.env.CLIENT_URL || "http://localhost:5173"
).split(",").map(origin => origin.trim());

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(express.json({ limit: "10kb" }));

app.use(express.urlencoded({
    extended: true,
    limit: "10kb"
}));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", limiter);


app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "To-Do List API is running"
    });
});


app.use("/api/tasks", taskRoutes);


app.use(notFound);


app.use(errorHandler);

module.exports = app;
