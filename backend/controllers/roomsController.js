const fs = require("fs");

function loadDB() {
  return JSON.parse(fs.readFileSync("./db.json"));
}

exports.getRooms = (req, res) => {
  const db = loadDB();
  res.json(db.rooms);
};

exports.createRoom = (req, res) => {
  const db = loadDB();
  const newRoom = {
    id: Date.now(),
    name: req.body.name,
    deviceId: req.body.deviceId,
    active: true
  };
  db.rooms.push(newRoom);
  fs.writeFileSync("./db.json", JSON.stringify(db, null, 2));
  res.json(newRoom);
};
