import { Link, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import "./nav.css";

function Nav() {
  const navigate = useNavigate();
  const [fullScreen, setFullScreen] = useState(false);

  const clickCountRef = useRef(0);
  const clickTimerRef = useRef(null);
  const jumpscareTimerRef = useRef(null);

  const logoUrl =
    "https://styles.redditmedia.com/t5_6zagyn/styles/communityIcon_ez8yzozx7ml91.png?width=256&s=248173c53bf22ceb7211e565d019d37bf54236a7";

  const handleLogoClick = () => {
    clickCountRef.current += 1;

    // reset timera kliknięć
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    // jeśli 3 kliknięcia → jumpscare
    if (clickCountRef.current === 3) {
      clickCountRef.current = 0;
      setFullScreen(true);

      jumpscareTimerRef.current = setTimeout(() => {
        setFullScreen(false);
      }, 1500);

      return;
    }

    // pojedyncze kliknięcie → natychmiast przejdź na /
    if (clickCountRef.current === 1) {
      navigate("/");
    }

    // timeout do resetowania licznika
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
      <nav>
        {/* LOGO */}
        <img
          src={logoUrl}
          alt="Logo"
          onClick={handleLogoClick}
          style={{ cursor: "pointer" }}
        />

        {/* MENU */}
        <ul>
          <Link to="/">Strona Główna</Link>
          <Link to="/add-movie">
            <i className="fa-solid fa-circle-plus"></i> Dodaj Film
          </Link>
        </ul>
      </nav>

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

export default Nav;
