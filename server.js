const express = require('express');
const path = require('path');
const { MongoClient, ObjectId } = require('mongodb');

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

// Connect to MongoDB.
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);
let db;

async function startServer() {
  try {
    await client.connect();
    console.log('Connected successfully to MongoDB');
    db = client.db('Webstore');

    // Root route confirming the server is running.
    app.get('/', function(req, res) {
      res.send('Perch After School Club API');
    });

    // Return all lessons from the MongoDB lesson collection.
    app.get('/lessons', async (req, res, next) => {
      try {
        const results = await db.collection('lesson').find({}).toArray();
        res.send(results);
      } catch (err) {
        next(err);
      }
    });

    // Search lessons by topic, location, price or space.
    app.get('/search', async (req, res, next) => {
      try {
        const query = (req.query.q || '').toLowerCase();
        const lessons = await db.collection('lesson').find({}).toArray();
        let results = [];

        for (let i = 0; i < lessons.length; i++) {
          let lesson = lessons[i];

          if (lesson.topic.toLowerCase().indexOf(query) !== -1 ||
            lesson.location.toLowerCase().indexOf(query) !== -1 ||
            ('' + lesson.price).indexOf(query) !== -1 ||
            ('' + lesson.space).indexOf(query) !== -1) {
            results.push(lesson);
          }
        }

        res.send(results);
      } catch (err) {
        next(err);
      }
    });

    // Return all teachers from the MongoDB teacher collection.
    app.get('/teachers', async (req, res, next) => {
      try {
        const results = await db.collection('teacher').find({}).toArray();
        res.send(results);
      } catch (err) {
        next(err);
      }
    });

    // Return all lessons taught by one teacher.
    app.get('/teachers/:id/lessons', async (req, res, next) => {
      try {
        const results = await db.collection('lesson').find({ teacherId: req.params.id }).toArray();
        res.send(results);
      } catch (err) {
        next(err);
      }
    });

    // Count how many spaces have been purchased for one lesson.
    app.get('/enrolment/:lessonid', async (req, res, next) => {
      try {
        if (!ObjectId.isValid(req.params.lessonid)) {
          return res.status(400).send({ msg: 'Invalid ObjectId' });
        }

        const orders = await db.collection('order').find({}).toArray();
        let enrolment = 0;

        for (let i = 0; i < orders.length; i++) {
          let lessonIDs = orders[i].lessonIDs || [];

          for (let j = 0; j < lessonIDs.length; j++) {
            if (lessonIDs[j] === req.params.lessonid) {
              enrolment++;
            }
          }
        }

        res.send({ lessonId: req.params.lessonid, enrolment: enrolment });
      } catch (err) {
        next(err);
      }
    });

    // Save a new order to the MongoDB order collection.
    app.post('/orders', async (req, res, next) => {
      try {
        const result = await db.collection('order').insertOne(req.body);
        res.status(201).send({ msg: 'success', insertedId: result.insertedId });
      } catch (err) {
        next(err);
      }
    });

    // Update a lesson by its id.
    app.put('/lessons/:id', async (req, res, next) => {
      try {
        if (!ObjectId.isValid(req.params.id)) {
          return res.status(400).send({ msg: 'Invalid ObjectId' });
        }

        const result = await db.collection('lesson').updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: req.body }
        );

        res.send(result.matchedCount === 1 ? { msg: 'success' } : { msg: 'error' });
      } catch (err) {
        next(err);
      }
    });

    // Return 404 for unmatched routes and missing images.
    app.use(function(req, res) {
      res.status(404).send('File not found!');
    });

    // Handle unexpected server errors.
    app.use((err, req, res, next) => {
      console.error(err);
      res.status(500).send({ error: 'Server error' });
    });

    // Render chooses the port; use 3000 locally.
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log('Express.js server running at localhost:' + port));
  } catch (err) {
    console.error('MongoDB connection failed:', err);
  }
}

startServer();
