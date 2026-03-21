import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import backup from "../assets/backup.png";
import {convertMinutes} from "../utils/utils"

export const MovieDetails = () => {
  const params =useParams();
  const [movie,setMovie] = useState([]);
  const [error, setError] = useState(null);
  const key = import.meta.env.VITE_API_KEY;
    const url = `https://api.tmdb.org/3/movie/${params.id}?api_key=${key}`;
    const image =movie.poster_path ? `https://image.tmdb.org/t/p/original${movie.poster_path}`:backup;

    useEffect(()=> {
        async function fetchMovies() {
            try {
                const res = await fetch(url);
                if (!res.ok) throw new Error("Network response was not ok");
                const jsonData = await res.json();
                setMovie(jsonData);
                console.log(jsonData);
            } catch (err) {
                console.error("Fetch error:", err);
                setError("Unable to connect to TMDB API. Please check your internet connection or use a VPN.");
            }
        }
        fetchMovies();
    },[]);
    useEffect(()=>{
      document.title = `${movie.title}`;
      })
  return <main className="container">
    <h5 className="text-danger py-2 border-bottom mb-3">{movie.title}</h5>
    {error && <div className="alert alert-danger">{error}</div>}
    <div className="row">
      <div className="col-md-4">
        <img src={image} className="img-fluid img-thumbnail"></img>
      </div>
      <div className="col-md-8">
        <h3 className="text-primary">{movie.title}</h3>
        <p className="mt-3">{movie.overview}</p>

        {movie.genres? (
          <p className="d-flex gap-3">
            {movie.genres.map((genre)=>(
              <span key={genre.id} className="badge bg-danger">{genre.name}</span>
            ))}
          </p>
        ):("")}

        <p className="mt-2">
            <i className="bi bi-star-fill text-warning"></i>{movie.vote_average} |
            <i className="bi bi-people-fill text-success"></i>{movie.vote_count} reviews
        </p>

        <table className="table table-bordered w-50 mt-2">
          <tbody>
            <tr>
              <th>Runtime</th>
              <td>{convertMinutes(movie.runtime)}</td>
            </tr>
            <tr>
              <th>Budget</th>
              <td>{movie.budget}</td>
            </tr>
            <tr>
              <th>Revenue</th>
              <td>{movie.revenue}</td>
            </tr>
            <tr>
              <th>Release Date</th>
              <td>{movie.release_date}</td>
            </tr>
          </tbody>
          </table>

          {movie.imdb_id && (
            <a className="btn btn-warning" target="_blank" href={`https://www.imdb.com/title/${movie.imdb_id}/`}>
              View in IMDB
            </a>
          )}
      </div>
    </div>
  </main>
}
