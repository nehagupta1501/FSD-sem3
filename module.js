const fs = require('fs');

fs.writeFileSync('syn.txt', 'This file  created synchronously.');
console.log('writeFileSync() has completed writing to syn.txt');

                                                           
// const data = fs.readFileSync('syn.txt', 'utf8');
// console.log('Data read from file:', data);  

fs.appendFileSync('syn.txt', '\nThis text is appended synchronously.');
console.log('appendFileSync() has completed appending to syn.txt');



// fs.unlinkSync('student1.txt');
// console.log('unlinkSync() has completed deleting student1.txt');
// fs.mkdirSync("fsd");
// console.log('fsd');


if(fs.existsSync('syn.txt'))
{
    console.log('syn.txt file exists');
}
else
{
    console.log('syn.txt file doesnt exist');
}
