const prompt = require('prompt-sync')();

let harga = Number(prompt('Masukan harga makanan: '));

const pajak = harga + 0.10;
const fee = harga + 0.05;
const total = harga + pajak + fee;

console.log('Harga makanan = ', harga);
console.log('Pajak = ', pajak);
console.log('fee = ', fee);
console.log('Total Harga = ', total);