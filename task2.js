const fs = require("fs");

const numbers = fs.readFileSync("numbers.txt", "utf-8").split("\n").map(Number);
const reversed = numbers.reverse();
fs.writeFileSync("numbers.txt", reversed.join("\n"));
console.log("numbers.txt fayliga teskari sonlar yozildi");
