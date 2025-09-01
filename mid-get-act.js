//Import Express and create the app
const express = require('express');
const app = express();

//Array for GET Method
const movies = [
  { id: 1, title: 'Superman' },
  { id: 2, title: 'Thor' },
  { id: 3, title: 'Iron Man' }
];

// Create the route to get ALL movies
app.get('/api/movies', (req, res) => {
  res.send(movies);
});

// get movie by id
app.get('/api/movies/:id', (req, res) => {
  // Find the movie in the array
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  
  // If the movie doesn't exist, return a 404 error
  if (!movie) return res.status(404).send('The movie with the given ID was not found.');
  
  // If the movie is found, send it as the response
  res.send(movie);
});

// Step 5: Start the server on port 4000
app.listen(4000, () => console.log('Listening on port 4000'));