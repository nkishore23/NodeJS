

const http = require('http');
const fs = require('fs');


// Reading file from json using sync method

const pokemonList  = fs.readFileSync("./pokemon.json", {encoding:"utf-8"});

const pokemons = JSON.parse(pokemonList);

// creating a server
const server = http.createServer((req, res) => {

    

   // const myUrl = new URL(`http://${process.env.HOST ?? 'localhost'}${req.url}`);

   const protocol = req?.socket?.encrypted ? 'https' : 'http';

   const myUrl = new URL(req.url, `${protocol}://${req.headers.host}`);

     if(myUrl.pathname === '/pokemon' && myUrl.searchParams.get('id') === null) {
        res.end(JSON.stringify(pokemon));
     }  else if(myUrl.searchParams.get('id') !== null) {
        /* const idParam = myUrl.searchParams.get('id')
        console.log(idParam)

        let result;

        if(idParam) {
            const id = parseInt(idParam);

            result = pokemon.find(p => p.id === id) || {'message': 'not found'}
        } else {
            result = pokemon;
        } */

            console.log('pokemon page loadeds');

            //res.end('his');   

            res.setHeader('Content-Type', 'application/json');

            

         const searchParam = myUrl.searchParams.get('id');

         if(searchParam) {
            const id = parseInt(searchParam);

            const result = pokemons.find(pokemon => {
                return pokemon.id === id;
            });

            if(result) {
                res.end(JSON.stringify(result));
            } else {
                res.end(JSON.stringify({'message': 'no pokemon found'}));
            }

            // Ternary operator

           //res.end(JSON.stringify(result ? result : {'message': 'no'}));
         }
    } else {
        res.end('not found');
    }


    /* if(req.url.startsWith("/pokemon/")) {
        const id = parseInt(req.url.split("/")[2]);
        console.log(id);
        const result = pokemon.find(p => p.id === id);
        res.setHeader('Content-Type', 'application/json');
        if(result) {
        res.end(JSON.stringify(result));
        } else {
            res.end(JSON.stringify({message: 'Pokemon is not found'}));
        }
    } else {
        res.end('not found');
    } */

    /* if(req.url === "/create") {
        res.end('created')
    } else if( req.url === "/update") {
        res.end('updated');
    } else if(req.url === '/delete') {
        res.end('deleted');
    } else {
        res.end('not found');
    }

    switch(req.url) {
        case "/":
            res.end('home page');
        break;
        case "/add":
            res.end('added');
        break;
        case "info":
            res.end('info fetched');
        break;
        default:
            res.end('404');
    } */
});


server.listen(8000,() => {
    console.log('Server up and running');
})

