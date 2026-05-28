const prompt = require('prompt-sync')();

const nilai = Number(prompt('Masukan nilai (0-100): '));

if(nilai <= 60){
    console.log('Grade E');
}
else if(nilai >= 60 && nilai <= 70){
    console.log('Grade D');
}
else if(nilai >= 71 && nilai <= 80){
    console.log('Grade C');
}
else if(nilai >= 81 && nilai <= 90){
    console.log('Grade B');
}
else if(nilai >= 91 && nilai <= 100){
    console.log('Grade A');
}
else{
    console.log('Nilai tidak ada');
}