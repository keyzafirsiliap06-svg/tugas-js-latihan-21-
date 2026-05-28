const prompt = require('prompt-sync')();

const angka = Number(prompt('Masukan 5 nomor: '))

if(angka === 78821){
    console.log('You are authenticated')
}
else{
    console.log('You have no access')
}