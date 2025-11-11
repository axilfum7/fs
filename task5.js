const fs = require("fs");
const secret = fs.readFileSync("secret.txt", "utf-8").trim();

function shiftLetter(ch) {
  if (/[A-Z]/.test(ch)) return ch === "Z" ? "A" : String.fromCharCode(ch.charCodeAt(0) + 1);
  if (/[a-z]/.test(ch)) return ch === "z" ? "a" : String.fromCharCode(ch.charCodeAt(0) +1);
  return ch;
}

const encoded = secret.split("").map(shiftLetter).join("");
fs.writeFileSync("encoded.txt", encoded);
console.log("encoded.txt fayli yaratildi");