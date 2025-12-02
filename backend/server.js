const express = require("express");
const fs = require("fs");
const cors = require("cors");

const roomsRoutes = require("./routes/rooms");
const alertsRoutes = require("./routes/alerts");
const historyRoutes = require("./routes/history");
const devicesRoutes = require("./routes/devices");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/rooms", roomsRoutes);
app.use("/alerts", alertsRoutes);
app.use("/history", historyRoutes);
app.use("/devices", devicesRoutes);

app.listen(3000, () => console.log("API rodando na porta 3000"));
