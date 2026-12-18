import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./style.scss";
export default function Header() {
  const [open, setOpen] = useState(false),
    [search, setSearch] = useState(false),
    [query, setQuery] = useState("");
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    if (query.trim()) {
      navigate("/search/" + encodeURIComponent(query.trim()));
      setSearch(false);
      setOpen(false);
    }
  };
  return (
    <header className={"header cinema-header " + (open ? "mobileView" : "")}>
      <div className="contentWrapper">
        <Link className="cinema-logo" to="/" onClick={() => setOpen(false)}>
          movix<span>◦</span>
        </Link>
        <nav
          className={open ? "cinema-nav open" : "cinema-nav"}
          aria-label="Main navigation"
        >
          <NavLink to="/explore/movie" onClick={() => setOpen(false)}>
            Movies
          </NavLink>
          <NavLink to="/explore/tv" onClick={() => setOpen(false)}>
            TV shows
          </NavLink>
          <a
            href="https://www.saifm.pro"
            target="_blank"
            rel="noopener noreferrer"
          >
            By Saif ↗
          </a>
        </nav>
        <div className="cinema-tools">
          <button
            type="button"
            aria-expanded={search}
            aria-controls="header-search"
            onClick={() => setSearch(!search)}
          >
            Search ⌕
          </button>
          <button
            type="button"
            className="cinema-menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {search && (
        <form
          id="header-search"
          className="cinema-search-panel"
          onSubmit={submit}
        >
          <label htmlFor="nav-query">Find a movie or series</label>
          <div>
            <input
              autoFocus
              id="nav-query"
              value={query}
              maxLength={160}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a title…"
            />
            <button type="submit" disabled={!query.trim()}>
              Search ↗
            </button>
            <button
              type="button"
              onClick={() => setSearch(false)}
              aria-label="Close search"
            >
              ×
            </button>
          </div>
        </form>
      )}
    </header>
  );
}
