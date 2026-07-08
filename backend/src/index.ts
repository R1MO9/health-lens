import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoute from "./routes/auth.route";
import predictRoute from "./routes/predict.route";
import historyRoute from "./routes/history.route";
import predictionsRoute from "./routes/predictions.route";
import profileRoute from "./routes/profile.route";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

const app = express();
const port = process.env.PORT || 4000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoute);
app.use("/api/predict", predictRoute);
app.use("/api/history", historyRoute);
app.use("/api/predictions", predictionsRoute);
app.use("/api/profile", profileRoute);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
