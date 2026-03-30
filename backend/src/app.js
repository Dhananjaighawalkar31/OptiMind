const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("./middlewares/rateLimit");
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const fatigueRoutes = require("./routes/fatigueRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const { authenticate } = require("./middlewares/authMiddleware");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("tiny"));
app.use(rateLimit);

app.use("/api/auth", authRoutes);

app.use("/api/events", authenticate, eventRoutes);
app.use("/api/fatigue", authenticate, fatigueRoutes);
app.use("/api/recommendations", authenticate, recommendationRoutes);
app.use("/api/analytics", authenticate, analyticsRoutes);

app.use(errorHandler);

module.exports = app;
