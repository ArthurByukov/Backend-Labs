const express = require('express');
const app = express();
const port = 3000;

const cities = [
  { id: 1, name: 'Moscow',        country: 'Russia',     population: 13000000 },
  { id: 2, name: 'Sain-Peterburg', country: 'Russia',   population: 5600000  },
  { id: 3, name: 'Minsk',         country: 'Belarus',   population: 2000000  },
  { id: 4, name: 'Almaty',        country: 'Kazahstan',  population: 2000000  },
  { id: 5, name: 'Tbylisi',       country: 'Georgia',     population: 1200000  }
];

const countries = [
  { id: 1, name: 'Russia',     capital: 'Moscow',        population: 146000000 },
  { id: 2, name: 'Belarus',   capital: 'Minsk',         population: 9300000   },
  { id: 3, name: 'Kazahstan',  capital: 'Astana',        population: 19000000  },
  { id: 4, name: 'Georgia',     capital: 'Tbylisi',       population: 3700000   }
];

// console log
app.use((req, resizeBy, next) =>{
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// 1.text document
app.get('/',(req,res) =>{
    res.send('Welcome on base server');
});
// --------Task---------

// '/'ENDPOINT
app.get('/', (req, res) => {
  res.type('text/plain').send('Lab 1 Backend is running');
});

// STATIC SITIES ENDPOINT 
app.get('/api/cities', (req, res) => {
  res.json(cities);
});

// STATIC CONTRIES ENDPOINT
app.get('/api/countries', (req, res) => {
  res.json(countries);
});
// --------------------


// 2. JSON ENDPOINT1    
app.get('/api/status', (req, res) =>{
    res.json({status: 'ok', uptime: process.uptime()});
});

// 3.1 JSON ENDPOINT 2
app.get('/api/info', (req, res) =>{
    res.json({author: 'Student', version: '1.0.0'});
});

// 3.2 JSON ENDPOINT TASK1
app.get('/api/health', (req, res) =>{
    res.json({"status": "online", "connections": 5} );
});


// 4. JSON EBDPOINT PAR
app.get('/api/users/:id', (req, res) => {
    res.json({
        message: "User information",
        userid: req.params.id
    });
});

// 404 processing
app.use((req, res) =>{
    res.status(404).json({error: "route not found"});
});
// START SERVER
app.listen(port, () => {
    console.log(`Server is working on http://localhost:${port}`);
});