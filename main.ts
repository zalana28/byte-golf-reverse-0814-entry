const fs = require("fs");
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) lines.pop();
const output = lines.map(line => [...line].reverse().join("") + "\n").join("");
fs.writeFileSync("/output/" + file.slice(0, -2) + "out", output);
