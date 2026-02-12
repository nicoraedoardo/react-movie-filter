function GenreFilter({ selectedGenre, setSelectedGenre }) {
  const handleChange = (e) => {
    setSelectedGenre(e.target.value);
  };

  return (
    <select value={selectedGenre} onChange={handleChange}>
      <option value="">Tutti i generi</option>
      <option value="Fantascienza">Fantascienza</option>
      <option value="Thriller">Thriller</option>
      <option value="Romantico">Romantico</option>
      <option value="Azione">Azione</option>
    </select>
  );
}

export default GenreFilter;
