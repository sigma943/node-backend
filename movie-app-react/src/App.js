import "./App.css";
import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import PrzyciskZeZdjeciem from "./Components/przycisk";

function App() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();
  const [fullScreen, setFullScreen] = useState(false);

  const clickCountRef = useRef(0);
  const clickTimerRef = useRef(null);
  const jumpscareTimerRef = useRef(null);

  const logoUrl =
    "https://bi.im-g.pl/im/a3/53/18/z25507747AMP,Adolf-Hitler.jpg";

  useEffect(() => {
    const fakeData = [
      { title: "Inception", year: 2010 },
      { title: "The Matrix", year: 1999 },
      { title: "Interstellar", year: 2014 },
    ];
    setMovies(fakeData);
  }, []);

  const Like = () => {};

  const handleLogoClick = () => {
    clickCountRef.current += 1;

    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    if (clickCountRef.current === 3) {
      clickCountRef.current = 0;
      setFullScreen(true);

      jumpscareTimerRef.current = setTimeout(() => {
        setFullScreen(false);
      }, 1500);

      return;
    }

    if (clickCountRef.current === 1) {
      navigate("/");
    }

    clickTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 1000);
  };

  const closeJumpscare = () => {
    setFullScreen(false);
    if (jumpscareTimerRef.current) {
      clearTimeout(jumpscareTimerRef.current);
    }
  };

  return (
    <>
      <header className="fixed-navbar">
        <div className="nav-logo">
          <img
            src="https://styles.redditmedia.com/t5_6zagyn/styles/communityIcon_ez8yzozx7ml91.png?width=256&s=248173c53bf22ceb7211e565d019d37bf54236a7"
            alt="Logo"
            className="logo-img"
            onClick={handleLogoClick}
            style={{ cursor: "pointer" }}
          />
        </div>
        <div className="nav-menu">
          <Link to="/">Strona Główna</Link>
          <Link to="/add-movie" className="add-btn">
            <i class="fa-solid fa-circle-plus"></i> Dodaj Film
          </Link>
        </div>
      </header>

      <main className="content-container">
        <h1 className="page-title">Lista filmów</h1>

        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.title} className="glass-card">
              <div className="card-header">
                <h2>{movie.title}</h2>
                <i className="fa-solid fa-star star-btn" onClick={Like}></i>
              </div>
              <span className="movie-year">{movie.year}</span>
              <p className="movie-desc">Przykładowy opis filmu.</p>
            </div>
          ))}
        </div>

        <div className="footer-btn">
          <PrzyciskZeZdjeciem />
        </div>
      </main>

      {/* JUMPSCARE */}
      {fullScreen && (
        <div
          onClick={closeJumpscare}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "black",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={logoUrl}
            alt="Jumpscare"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      )}
    </>
  );
}

export default App;
