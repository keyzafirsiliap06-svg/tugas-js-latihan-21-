const a = 8.3;
const c = ("3.2");

const cNumber = Number(c)   
            
console.log(a + " + " + cNumber + " = " + (a + cNumber));
console.log(a + " - " + cNumber + " = " + (a - cNumber).toFixed(1));
console.log(a + " x " + cNumber + " = " + (a * cNumber).toFixed(2));
console.log(a + " / " + cNumber + " = " + (a / cNumber));
console.log(a + " % " + cNumber + " = " + (parseInt(a) % parseInt(cNumber)));
