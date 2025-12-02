exports.pushReading = (req, res) => {
  const fs = require("fs");
  const db = JSON.parse(fs.readFileSync("./db.json"));

  const roomId = Number(req.body.roomId);
  const temperature = Number(req.body.temperature);
  const humidity = Number(req.body.humidity);
  const timestamp = new Date().toISOString();

  db.readings.push({
    roomId,
    temperature,
    humidity,
    timestamp
  });

  if (!db.alertsEvents) db.alertsEvents = [];

  const config = (db.alerts || []).find(a => Number(a.roomId) === roomId);

  if (config) {
    const deltaT = 0.5;
    const deltaU = 2;

    const tMin = Number(config.tMin);
    const tMax = Number(config.tMax);
    const uMin = Number(config.uMin);
    const uMax = Number(config.uMax);

    const openEvent = (metric, type) => db.alertsEvents.find(e => e.roomId === roomId && e.metric === metric && e.type === type && e.status === "open");
    const createEvent = (metric, type, value, threshold) => {
      db.alertsEvents.push({
        roomId,
        metric,
        type,
        status: "open",
        openedAt: timestamp,
        lastTimestamp: timestamp,
        value,
        threshold
      });
    };
    const closeEvent = (event, value) => {
      event.status = "closed";
      event.closedAt = timestamp;
      event.lastTimestamp = timestamp;
      event.value = value;
    };
    const updateOpen = (event, value) => {
      event.lastTimestamp = timestamp;
      event.value = value;
    };

    if (!Number.isNaN(tMax) && temperature > tMax) {
      const e = openEvent("temperature", "high");
      if (!e) createEvent("temperature", "high", temperature, tMax);
      else updateOpen(e, temperature);
    } else if (!Number.isNaN(tMax)) {
      const e = openEvent("temperature", "high");
      if (e && temperature < tMax - deltaT) closeEvent(e, temperature);
    }

    if (!Number.isNaN(tMin) && temperature < tMin) {
      const e = openEvent("temperature", "low");
      if (!e) createEvent("temperature", "low", temperature, tMin);
      else updateOpen(e, temperature);
    } else if (!Number.isNaN(tMin)) {
      const e = openEvent("temperature", "low");
      if (e && temperature > tMin + deltaT) closeEvent(e, temperature);
    }

    if (!Number.isNaN(uMax) && humidity > uMax) {
      const e = openEvent("humidity", "high");
      if (!e) createEvent("humidity", "high", humidity, uMax);
      else updateOpen(e, humidity);
    } else if (!Number.isNaN(uMax)) {
      const e = openEvent("humidity", "high");
      if (e && humidity < uMax - deltaU) closeEvent(e, humidity);
    }

    if (!Number.isNaN(uMin) && humidity < uMin) {
      const e = openEvent("humidity", "low");
      if (!e) createEvent("humidity", "low", humidity, uMin);
      else updateOpen(e, humidity);
    } else if (!Number.isNaN(uMin)) {
      const e = openEvent("humidity", "low");
      if (e && humidity > uMin + deltaU) closeEvent(e, humidity);
    }
  }

  fs.writeFileSync("./db.json", JSON.stringify(db, null, 2));
  res.json({ success: true });
};
