const express = require('express');

const app = express();

// Root route confirming the server is running.
app.get('/', function(req, res) {
  res.send('Perch After School Club API');
});

app.listen(3000, function() {
  console.log('Express.js server running at localhost:3000');
});
