import express from "express";
import calendarRoute from "./routes/calendar.route";

const app = express();

app.use(express.json());

app.use("/calendar", calendarRoute);

export default app;