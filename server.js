const express = require('express');
const path = require('path');
const lessons = require('./lessonsData');

const app = express();

// Log each incoming request to the server console.
app.use(function(req, res, next) {
  console.log('Request method: ' + req.method);
  console.log('Request URL: ' + req.url);
  console.log('Request date: ' + new Date());

  next();
});

// Parse incoming JSON request bodies.
app.use(express.json());

// Allow cross-origin API requests from the frontend.
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,HEAD,OPTIONS,POST,PUT,DELETE');
  res.setHeader('Access-Control-Allow-Headers',
    'Origin, Accept, X-Requested-With, Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// Serve lesson images from the images folder.
const imagePath = path.resolve(__dirname, 'images');
app.use('/images', express.static(imagePath));

// Root route confirming the server is running.
app.get('/', function(req, res) {
  res.send('Perch After School Club API');
});

// Return all lessons as JSON.
app.get('/lessons', function(req, res) {
  res.send(lessons);
});

// Return 404 for unmatched routes and missing images.
app.use(function(req, res) {
  res.status(404).send('File not found!');
});

app.listen(3000, function() {
  console.log('Express.js server running at localhost:3000');
});
