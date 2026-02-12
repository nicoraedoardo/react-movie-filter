function MovieList({ movies }) {
  return (
    <ul>
      {movies.map((movie, index) => (
        <li key={index}>
          {movie.title} - {movie.genre}
        </li>
      ))}
    </ul>
  );
}

export default MovieList;
