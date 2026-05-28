const prompt = require('prompt-sync')();

const huruf = prompt('Masukan satu huruf: ').toLowerCase();

const vokal = ["a", "i", "u", "e", "o"];

if(vokal.includes(huruf)){
    console.log('Huruf vokal');
}
else{
    console.log('Bukan huruf vokal');
}