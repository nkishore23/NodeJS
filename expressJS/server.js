const express = require('express');
const fs  = require('fs');
const { json } = require('stream/consumers');

 // create an express object 
const app = express();

app.use(express.json());

const fruits = JSON.parse(fs.readFileSync('./fruits.json', {encoding: 'utf-8'}));

app.get('/fruits', (req, res)=> {
    //res.end('fruits are there')  // https methods
    res.json(fruits);
})


app.get('/fruits/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const fruit = fruits.find(f => f.id === id);

    if(fruit) {
        res.json(fruit);
    } else {
        res.json({message: 'No data found'});
    }
});




// create and start a server
app.listen(8080, () => {
    console.log('Server started');
})

