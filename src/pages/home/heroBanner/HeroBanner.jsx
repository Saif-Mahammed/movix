import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import useFetch from "../../../hooks/useFetch";
import "./style.scss";
export default function HeroBanner() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { url } = useSelector((state) => state.home);
  const { data, loading, error } = useFetch("/movie/upcoming");
  const films = (data?.results || [])
    .filter((item) => item.poster_path)
    .slice(0, 3);
  const submit = (event) => {
    event.preventDefault();
    if (query.trim()) navigate("/search/" + encodeURIComponent(query.trim()));
  };
  return (
    <section className="cinema-hero contentWrapper">
      <div className="cinema-hero-copy">
        <p className="cinema-kicker">
          <i />A good story is always worth finding.
        </p>
        <h1>
          Your next
          <br />
          great watch.
        </h1>
        <p className="cinema-intro">
          Big-screen moments. One-more-episode nights. Find a film or series
          that stays with you.
        </p>
        <form className="cinema-hero-search" onSubmit={submit}>
          <label className="sr-only" htmlFor="hero-query">
            Search movies and TV shows
          </label>
          <input
            id="hero-query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            maxLength={160}
            placeholder="What are you in the mood for?"
          />
          <button type="submit" disabled={!query.trim()}>
            Find it ↗
          </button>
        </form>
        <div className="cinema-quick-links">
          <Link to="/explore/movie">Explore movies →</Link>
          <Link to="/explore/tv">Discover TV shows →</Link>
        </div>
      </div>
      <div className="cinema-poster-stage">
        <div className="cinema-poster-caption">
          <span>Coming into focus.</span>
          <span>Film / Television</span>
        </div>
        {films.length ? (
          films.map((film, index) => (
            <Link
              key={film.id}
              className={"cinema-poster poster-" + index}
              to={"/movie/" + film.id}
            >
              <img
                src={
                  (url.poster || "https://image.tmdb.org/t/p/w500") +
                  film.poster_path
                }
                alt={film.title || film.name}
              />
              <span>{film.title || film.name}</span>
            </Link>
          ))
        ) : (
          <div className="cinema-placeholder" aria-hidden="true">
            <div />
            <div />
            <strong>
              m<span>◦</span>
            </strong>
            <p>
              There’s a story
              <br />
              for every mood.
            </p>
          </div>
        )}
        <p className="cinema-stage-note" role="status">
          {loading
            ? "Bringing the next stories into view…"
            : error
              ? "The movie library is temporarily unavailable. Please try again later."
              : "A few upcoming stories to explore."}
        </p>
      </div>
    </section>
  );
}
