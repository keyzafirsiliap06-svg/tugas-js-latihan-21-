const prompt = require('prompt-sync')();

const x = parseInt(prompt('Masukan bilangan x: '));
const y = parseInt(prompt('Masukan bilangan y: '));
const z = parseInt(prompt('Masukan bilangan z: '));

let terbesar = x;
let terkecil = x;

if (y > terbesar){
    terbesar = y;
}
if (z > terbesar){
    terbesar = z;
}
if(y < terkecil){
    terkecil = y;
}
if(z < terkecil){
    terkecil = z;
}

console.log('Terbesar: ' + terbesar);
console.log('Terkecil: ' + terkecil);