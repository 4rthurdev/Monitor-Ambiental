exports.pushReading = (req, res) => {
  const fs = require("fs");
  const db = JSON.parse(fs.readFileSync("./db.json"));

  db.readings.push({
    roomId: req.body.roomId,
    temperature: req.body.temperature,
    humidity: req.body.humidity,
    timestamp: new Date().toISOString()
  });

  fs.writeFileSync("./db.json", JSON.stringify(db, null, 2));
  res.json({ success: true });
};
