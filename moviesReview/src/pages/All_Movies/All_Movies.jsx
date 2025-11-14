import { useEffect,useState } from "react";
function All_Movies({ id }) {
  const [movie, setMovie] = useState(null);
  const apiKey = "YOUR_TMDB_API_KEY";

  useEffect(() => {
    fetch(`https://api.tmdb.org/3/movie/${id}?api_key=${apiKey}`)
      .then(r => r.json())
      .then(data => setMovie(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!movie) return <p>Loading…</p>;

  return (
 <div>
  <h2>All Movies</h2>

  <div className="card" style={{ width: "18rem" }}>
    <div className="card-body">
      <h2>Name: {movie.title}</h2>
      <p className="card-text">Release date: {movie.release_date}</p>
      <button
        className="btn btn-primary w-100 mt-3"
        style={{
          fontSize: "0.85rem",
          padding: "0.25rem 0.5rem"
        }}
      >
        Review Movie
      </button>
    </div>
  </div>
</div>


   
  );
}

export default All_Movies