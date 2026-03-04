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

app.post('/fruits', (req, res) => {
    const {name, color, price_per_kg, in_stock, origin_country} = req.body || {};

    if(name === undefined || color===undefined || price_per_kg===undefined || in_stock===undefined || origin_country===undefined) {
        return res.json({message: 'all fields are required'});
    }

    const newFruit = {
        id: fruits.length > 0 ? fruits[fruits.length - 1].id + 1 : 1,
        name,
        color,
        price_per_kg,
        in_stock,
        origin_country
    };

    fruits.push(newFruit);

    fs.writeFileSync('./fruits.json', JSON.stringify(fruits, null, 2));

    res.status(201).json(newFruit);
})




// create and start a server
app.listen(8080, () => {
    console.log('Server started');
})

