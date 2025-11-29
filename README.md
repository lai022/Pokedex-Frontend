Prerequisites
- Node.js (v18 or above recommended)
- npm (comes with Node.js)

Install dependencies
- npm install

Start the development server
- npm run dev (The app will run on http://localhost:3000 by default)

API Documentation
Endpoint
- GET http://127.0.0.1:8000/api/pokemons

Query Parameters
- page (int, current page number)
- limit (int, number of records per page)

Sample Request
- GET http://127.0.0.1:8000/api/pokemons?page=1&limit=20

Sample Response
[
    {
        "name": "bulbasaur",
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
        "types": [
            "grass",
            "poison"
        ],
        "height": 7,
        "weight": 69
    },
]    


