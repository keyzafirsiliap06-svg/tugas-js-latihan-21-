const prompt = require('prompt-sync')();

let rpl1 = Number(prompt('Masukan Jumlah Siswa kelas X RPL 1: '));
let rpl2 = Number(prompt('Masukan Jumlah Siswa kelas X RPL 2: '));
let tkj1 = Number(prompt('Masukan Jumlah Siswa Kelas X TKJ 1: '));
let tkj2 = Number(prompt('Masukan Jumlah Siswa Kelas X TKJ 2: '));

let total = rpl1 + rpl2 + tkj1 + tkj2;

console.log('Total semua siswa = ', total);