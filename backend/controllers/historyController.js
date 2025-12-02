const fs = require("fs");

function loadDB() {
  return JSON.parse(fs.readFileSync("./db.json"));
}

exports.getHistory = (req, res) => {
  const db = loadDB();
  const { roomId } = req.params;

  const result = db.readings.filter(r => r.roomId == roomId);
  res.json(result);
};
