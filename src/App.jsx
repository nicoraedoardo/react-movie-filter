import { useState, useEffect } from "react";
import { movies } from "./data/movies";
import MovieList from "./components/MovieList";
import GenreFilter from "./components/GenreFilter";

function App() {
  const [selectedGenre, setSelectedGenre] = useState("");
  const [filteredMovies, setFilteredMovies] = useState(movies);

  return (
    <div>
      <h1>Filtro Film</h1>
      <GenreFilter
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
      />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
