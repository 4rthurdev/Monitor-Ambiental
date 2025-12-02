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
    roomId: req.body.roomId,
    tMin: req.body.tMin,
    tMax: req.body.tMax,
    uMin: req.body.uMin,
    uMax: req.body.uMax
  };

  if (index >= 0) db.alerts[index] = newConfig;
  else db.alerts.push(newConfig);

  fs.writeFileSync("./db.json", JSON.stringify(db, null, 2));
  res.json({ success: true });
};
