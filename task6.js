const fs = require("fs");
const now = new Date();
const formatted = `[${now.toISOString().replace("T", " ").split(".")[0]}] program started\n`;
fs.appendFileSync("logs.txt", formatted);
console.log("logs.txt fayliga vaqt yozildi");
