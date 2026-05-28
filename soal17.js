const prompt = require('prompt-sync')();

const harga = Number(prompt('Masukan harga barang: '))
let diskon = 0 
let total = harga

if(harga >= 200000){
    diskon = harga * 0.075
    total = harga - diskon
}

console.log('Harga barang = ', harga)
console.log('Diskon = ', diskon)
console.log('Total harga = ', total)