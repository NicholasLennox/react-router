# Kata - React Movie Gallery and Details

Build a React app that displays a gallery of movies and lets the user open a details page for a single movie.

The app should include:

* a home page
* a movies page that shows all movies
* a movie details page for one selected movie

The routes should be:

* `/home`
* `/movies`
* `/movies/:id`

The app should work like this:

* `/movies` shows a gallery of movie cards
* each card shows a short summary
* clicking a movie opens `/movies/:id`
* `/movies/:id` shows more detailed information about that movie

Use components to organise the UI. A good split would be:

* `MovieCard`
* `MoviesGallery`
* `MovieDetails`

Think carefully about what belongs in:

* `pages`
* `components`
* `data`
* `services`

**Note**: Use AI to help you with the styling, keep it simple.

## Data

Create a file called `movies.js` inside `src/data` and add the following data:

```js
const movies = [
  {
    id: 1,
    title: 'The Dark Knight',
    genre: 'Action',
    year: 2008,
    rating: 5,
    shortDescription: 'Batman faces the Joker in Gotham.',
    description: 'Batman, Gordon, and Harvey Dent try to dismantle organised crime in Gotham, but the Joker pushes the city into chaos.',
    director: 'Christopher Nolan',
    runtime: 152
  },
  {
    id: 2,
    title: 'Inception',
    genre: 'Sci-Fi',
    year: 2010,
    rating: 5,
    shortDescription: 'A thief steals secrets through dreams.',
    description: 'Dom Cobb leads a team into layered dream worlds to plant an idea in a target’s mind.',
    director: 'Christopher Nolan',
    runtime: 148
  },
  {
    id: 3,
    title: 'Interstellar',
    genre: 'Sci-Fi',
    year: 2014,
    rating: 4,
    shortDescription: 'A space mission searches for humanity’s future.',
    description: 'A group of astronauts travel through a wormhole to find a new home for humanity as Earth becomes less habitable.',
    director: 'Christopher Nolan',
    runtime: 169
  },
  {
    id: 4,
    title: 'Shrek',
    genre: 'Animation',
    year: 2001,
    rating: 4,
    shortDescription: 'An ogre rescues a princess.',
    description: 'Shrek sets out to rescue Princess Fiona and reclaim the peace of his swamp.',
    director: 'Andrew Adamson',
    runtime: 90
  },
  {
    id: 5,
    title: 'Toy Story',
    genre: 'Animation',
    year: 1995,
    rating: 5,
    shortDescription: 'Toys come to life when no one is watching.',
    description: 'Woody and Buzz Lightyear compete for Andy’s attention and end up learning to work together.',
    director: 'John Lasseter',
    runtime: 81
  },
  {
    id: 6,
    title: 'The Godfather',
    genre: 'Crime',
    year: 1972,
    rating: 5,
    shortDescription: 'A mafia family struggles with power and loyalty.',
    description: 'The Corleone family navigates violence, loyalty, and succession in the American crime world.',
    director: 'Francis Ford Coppola',
    runtime: 175
  },
  {
    id: 7,
    title: 'Finding Nemo',
    genre: 'Animation',
    year: 2003,
    rating: 4,
    shortDescription: 'A clownfish searches for his son.',
    description: 'Marlin crosses the ocean with Dory to rescue Nemo after he is taken from the reef.',
    director: 'Andrew Stanton',
    runtime: 100
  },
  {
    id: 8,
    title: 'Gladiator',
    genre: 'Action',
    year: 2000,
    rating: 4,
    shortDescription: 'A betrayed general fights for revenge.',
    description: 'Maximus is forced into slavery and becomes a gladiator after betrayal in the Roman Empire.',
    director: 'Ridley Scott',
    runtime: 155
  },
  {
    id: 9,
    title: 'The Matrix',
    genre: 'Sci-Fi',
    year: 1999,
    rating: 5,
    shortDescription: 'A hacker discovers the truth about reality.',
    description: 'Neo learns that the world he knows is a simulation and joins the fight against the machines.',
    director: 'The Wachowskis',
    runtime: 136
  },
  {
    id: 10,
    title: 'Whiplash',
    genre: 'Drama',
    year: 2014,
    rating: 4,
    shortDescription: 'A drummer is pushed to his limits.',
    description: 'A young musician faces intense pressure from a demanding instructor at a music conservatory.',
    director: 'Damien Chazelle',
    runtime: 107
  }
]

export default movies
```

**Note**: You can add imageUrl if you'd like. 

## Service Layer

Create a file called `movieService.js` inside `src/services`.

It should provide functions like:

* `getAllMovies()`
* `getMovieById(id)`

This keeps data access separate from the UI.

## Suggested Structure

```txt
src/
  components/
    movies/
      MovieCard.jsx
      MovieDetails.jsx
      MoviesGallery.jsx
    shared/
      NavBar.jsx
  data/
    movies.js
  pages/
    HomePage.jsx
    MovieDetailsPage.jsx
    MoviesPage.jsx
  services/
    movieService.js
  App.jsx
```

## Bonus

- Add a search function to filter movies in the gallery view
- Add a filter for a minimum rating