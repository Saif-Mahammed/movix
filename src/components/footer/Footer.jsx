import { Link } from "react-router-dom";
import ContentWrapper from "../contentWrapper/ContentWrapper";
import "./style.scss";
export default function Footer() {
  return (
    <footer className="footer cinema-footer">
      <ContentWrapper>
        <div className="cinema-footer-top">
          <Link className="cinema-logo" to="/">
            movix◦
          </Link>
          <p>
            Stories worth finding.
            <br />
            An experiment in movie discovery.
          </p>
          <a
            href="https://www.saifm.pro"
            target="_blank"
            rel="noopener noreferrer"
          >
            Built by Saif Mahammed ↗
          </a>
        </div>
        <div className="cinema-footer-bottom">
          <span>Film and television data provided by TMDB.</span>
          <span>
            This product uses the TMDB API but is not endorsed or certified by
            TMDB.
          </span>
        </div>
      </ContentWrapper>
    </footer>
  );
}
