const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("n ni kiriting: ", (n) => {
  n = Number(n);
  let fib = [1, 1];
  for (let i = 2; i < n; i++) fib[i] = fib[i - 1] + fib[i - 2];
  const result = fib.slice(0, n).join(", ");
  fs.writeFileSync("fibonacci.txt", result);
  console.log("fibonacci.txt fayliga yozildi");
  rl.close();
});
