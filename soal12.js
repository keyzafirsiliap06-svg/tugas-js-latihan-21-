const prompt = require('prompt-sync')();

const r = prompt("Masukan nilai jari-jari: ");

const rNumber = Number (r)

console.log("Volume = " + (4 / 3 * Math.PI * (rNumber + rNumber + rNumber)).toFixed(2));
console.log("Luas perNumbermukaan = " + (4 * Math.PI  * (rNumber + rNumber)).toFixed(2));