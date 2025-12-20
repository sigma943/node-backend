const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    description: "",
    director: "",
    likes: 0,
  },
  {
    id: 2,
    title: "The Matrix",
    year: 1999,
    description: "",
    director: "",
    likes: 0,
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    description: "",
    director: "",
    likes: 0,
  },
  {
    id: 4,
    title: "Avatar",
    year: 2009,
    description: "",
    director: "James Cameron",
    likes: 200,
  },
];

export function getMovie(req, res) {

  const id = parseInt(req.params.id);
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json(movie);
}

export function getMovies(req, res) {
  res.json(movies[3]); // Avatar
}

export function createMovie(req, res) {
  const newMovie = req.body;

  console.log(`[Movie Created]: ${newMovie.title}`);
  res.status(201).json(newMovie);
}
