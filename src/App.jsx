import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchShows = async () => {
    if (!search.trim()) {
      setError("Please enter a TV show name");
      setShows([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(search)}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();

      setShows(data);

      if (data.length === 0) {
        setError("No shows found!");
      }
    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>🎬 TV Show Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search TV shows..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && searchShows()
          }
        />

        <button onClick={searchShows}>Search</button>
      </div>

      {loading && <h3>Searching...</h3>}

      {error && <p className="error">{error}</p>}

      <div className="movie-list">
        {shows.map((item) => (
          <div className="movie-card" key={item.show.id}>
            <img
              src={
                item.show.image?.medium ||
                "https://placehold.co/210x295?text=No+Image"
              }
              alt={item.show.name}
            />

            <h3>{item.show.name}</h3>

            <p>
              {item.show.premiered || "Release date unavailable"}
            </p>

            <p>
              {item.show.genres?.join(", ")}
            </p>

            <p>
              ⭐ {item.show.rating?.average || "N/A"}
            </p>
          </div>
        ))}
      </div>

      <footer>
        Data provided by <a href="https://www.tvmaze.com/">TVmaze</a>
      </footer>
    </div>
  );
}

export default App;