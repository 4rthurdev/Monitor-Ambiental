const fs = require("fs");

function loadDB() {
  return JSON.parse(fs.readFileSync("./db.json"));
}

exports.getAlertConfig = (req, res) => {
  const db = loadDB();
  const config = db.alerts.find(a => a.roomId == req.params.id);
  res.json(config || {});
};

exports.saveAlertConfig = (req, res) => {
  const db = loadDB();
  const index = db.alerts.findIndex(a => a.roomId == req.body.roomId);

  const newConfig = {
    roomId: Number(req.body.roomId),
    tMin: Number(req.body.tMin),
    tMax: Number(req.body.tMax),
    uMin: Number(req.body.uMin),
    uMax: Number(req.body.uMax)
  };

  if ([newConfig.tMin, newConfig.tMax, newConfig.uMin, newConfig.uMax].some(v => Number.isNaN(v))) {
    return res.status(400).json({ error: "invalid_limits" });
  }
  if (newConfig.tMin > newConfig.tMax || newConfig.uMin > newConfig.uMax) {
    return res.status(400).json({ error: "min_greater_than_max" });
  }

  if (index >= 0) db.alerts[index] = newConfig;
  else db.alerts.push(newConfig);

  fs.writeFileSync("./db.json", JSON.stringify(db, null, 2));
  res.json({ success: true });
};

exports.getAlertStatus = (req, res) => {
  const db = loadDB();
  const roomId = Number(req.params.id);
  const config = (db.alerts || []).find(a => Number(a.roomId) === roomId);
  const readings = db.readings.filter(r => Number(r.roomId) === roomId);
  const latest = readings.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];

  const status = [];
  if (config && latest) {
    const tMin = Number(config.tMin);
    const tMax = Number(config.tMax);
    const uMin = Number(config.uMin);
    const uMax = Number(config.uMax);
    if (!Number.isNaN(tMax) && latest.temperature > tMax) status.push({ metric: "temperature", type: "high", value: latest.temperature, threshold: tMax });
    if (!Number.isNaN(tMin) && latest.temperature < tMin) status.push({ metric: "temperature", type: "low", value: latest.temperature, threshold: tMin });
    if (!Number.isNaN(uMax) && latest.humidity > uMax) status.push({ metric: "humidity", type: "high", value: latest.humidity, threshold: uMax });
    if (!Number.isNaN(uMin) && latest.humidity < uMin) status.push({ metric: "humidity", type: "low", value: latest.humidity, threshold: uMin });
  }

  res.json({ roomId, status });
};

exports.getAlertEvents = (req, res) => {
  const db = loadDB();
  const roomId = Number(req.params.id);
  const from = req.query.from ? new Date(String(req.query.from)).toISOString() : undefined;
  const to = req.query.to ? new Date(String(req.query.to)).toISOString() : undefined;
  let events = (db.alertsEvents || []).filter(e => e.roomId === roomId);
  events = events.sort((a, b) => new Date(a.openedAt) - new Date(b.openedAt));
  if (from) events = events.filter(e => e.openedAt >= from);
  if (to) events = events.filter(e => (e.closedAt || e.openedAt) <= to);
  res.json(events);
};

exports.getOpenAlerts = (req, res) => {
  const db = loadDB();
  const open = (db.alertsEvents || []).filter(e => e.status === "open");
  res.json(open);
};
