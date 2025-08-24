import { useState, useEffect } from "react";
import "./index.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [popularMovies, setPopularMovies] = useState([]);
  const API_KEY = "6e25270";

  // Search movies by user query
  const searchMovies = async () => {
    if (!query) return;
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      const data = await res.json();
      if (data.Response === "True") {
        const detailedMovies = await Promise.all(
          data.Search.map(async (movie) => {
            const detailsRes = await fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${API_KEY}`);
            return await detailsRes.json();
          })
        );
        setMovies(detailedMovies);
        setError("");
      } else {
        setMovies([]);
        setError(data.Error);
      }
    } catch {
      setError("Something went wrong!");
      setMovies([]);
    }
  };

  // Fetch popular movies by genre on page load
  useEffect(() => {
    const fetchPopular = async () => {
      const genreMovies = {
  Comedy: "Deadpool",
  Romance: "La La Land",
  Action: "Mad Max: Fury Road",
  Thriller: "Shutter Island",
  Horror: "A Quiet Place",
  SciFi: "Blade Runner 2049"
};



      let fetchedMovies = [];
      for (let genre in genreMovies) {
        const keyword = genreMovies[genre];
        try {
          const res = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(keyword)}&apikey=${API_KEY}`);
          const data = await res.json();
          if (data.Response === "True") {
            fetchedMovies.push(data);
          }
        } catch (err) {
          console.log(err);
        }
      }
      setPopularMovies(fetchedMovies);
    };

    fetchPopular();
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">CineScope</h1>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Movies</h1>
          <p>Search, explore plots, and check ratings instantly!</p>
          <div className="search" style={{ marginTop: "20px" }}>
            <input
              type="text"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button onClick={searchMovies}>Search</button>
          </div>
        </div>
      </section>

      {/* Movies Section */}
      <section className="movies">
        {error && <p className="no-movies">{error}</p>}
        {!error && movies.length === 0 && (
          <h2 style={{ textAlign: "center", width: "100%", marginTop: "20px" }}>Popular Movies</h2>
        )}
        {(movies.length === 0 ? popularMovies : movies).map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
              alt={movie.Title}
            />
            <h3>{movie.Title} ({movie.Year})</h3>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p style={{ fontSize: "0.9rem" }}><strong>Plot:</strong> {movie.Plot}</p>
            <h4>Ratings:</h4>
            {movie.Ratings && movie.Ratings.length > 0 ? (
              <ul style={{ paddingLeft: "1rem", fontSize: "0.9rem" }}>
                {movie.Ratings.map((rating, index) => (
                  <li key={index}>{rating.Source}: {rating.Value}</li>
                ))}
              </ul>
            ) : (
              <p>No ratings available.</p>
            )}
          </div>
        ))}
      </section>
    </>
  );
}
