const prompt = require('prompt-sync')();

const bilangan = parseInt(prompt('Masukan bilangan: '));

if (bilangan % 7 === 0){
    console.log('Anda beruntung');
}
else {
    console.log('Anda kurang beruntung');
}