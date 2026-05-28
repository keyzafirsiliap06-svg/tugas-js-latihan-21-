const prompt = require('prompt-sync')();

let l = prompt('Masukan nilai lebar: ');
let p = prompt('Masukan nilai panjang: ');

const L = p * l;  
const K = 2 * (p * l);

console.log('Luas = ', L);
console.log('Keliling = ', K);