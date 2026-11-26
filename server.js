const express = require('express');

const app = express();

// Log each incoming request to the server console.
app.use(function(req, res, next) {
  console.log('Request method: ' + req.method);
  console.log('Request URL: ' + req.url);
  console.log('Request date: ' + new Date());

  next();
});

// Root route confirming the server is running.
app.get('/', function(req, res) {
  res.send('Perch After School Club API');
});

app.listen(3000, function() {
  console.log('Express.js server running at localhost:3000');
});
