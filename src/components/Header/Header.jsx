import "./header.css";
import { Link, useLocation } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

import logo from "../../assets/images/marvel-logo.png";

const Header = ({ search, setSearch }) => {
  const location = useLocation();
  return (
    <header>
      <div className="container">
        <Link to="/">
          <img src={logo} alt="logo marvel" />
        </Link>
        {location.pathname === "/" && (
          <div className="filters">
            <input
              type="text"
              placeholder={"Recherche ton super-heros"}
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
              }}
            />

            <FaSearch className="search-glass" />
          </div>
        )}
        {location.pathname === "/comics" && (
          <div className="filters">
            <FaSearch className="search-glass" />
            <input
              type="text"
              placeholder={"Recherche ton comics"}
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
              }}
            />
          </div>
        )}
        <menu>
          <Link to="/">
            <p>Characters</p>
          </Link>
          <Link to="/comics">
            <p>Comics</p>
          </Link>
          <Link to="/favoris">
            <p>Favoris</p>
          </Link>
        </menu>
      </div>
    </header>
  );
};

export default Header;
