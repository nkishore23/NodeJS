

const fs = require('fs');

// Reading file synchronously

const data = fs.readFileSync('./Sample.txt', {encoding:'utf-8'});
console.log(data);

console.log("Reading file synchronously...");

// Reading file asynchronously

const dataAsync = fs.readFile('./Sample.txt', 'utf-8', (err, data) => {
    if(err) {
        console.error(err);
        return;
    } else {
        console.log(data);
    }
})

console.log("Reading file asynchronously...");



// writing file synchronously

fs.writeFileSync('./Sample.txt', 'This is a sample text file.',{encding: 'urf-8'})
console.log("File written synchronously...");


// writing file asynchronously

fs.writeFile('./Sample.txt', 'This is a another sample text files', {encoding: 'utf-8'}, (err) => {
    if(err) {
        console.error(err);
        return;
    }
})

console.log("File written asynchronously...");



fs.appendFile('./Sample.txt', '\n This is second line.', {encoding:'utf-8'}, (err)=> {
    if(err) {
        console.error(err);
        return;
    }
});

fs.appendFileSync('./Sample.txt', '\n This is append File using AppendFileSync', {})
console.log(new Date().getFullYear(),"File appended successfully...");