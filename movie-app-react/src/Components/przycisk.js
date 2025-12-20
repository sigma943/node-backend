import { useState } from "react";

function PrzyciskZeZdjeciem() {
  const [showImage, setShowImage] = useState(false);

  const handleClick = () => {
    setShowImage(true);
    setTimeout(() => setShowImage(false), 1500);
  };

  return (
    <>
      <button onClick={handleClick}>Naciśnij mnie</button>

      {showImage && (
        <div style={overlayStyle}>
          <img
            src="https://samorzad.gov.pl/photo/format/93319bde-5f99-47ad-b941-55d87b1243f4/resolution/1920x810"
            alt="Zdjęcie"
            style={imageStyle}
          />
        </div>
      )}
    </>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "black",
  zIndex: 9999,
};

const imageStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

export default PrzyciskZeZdjeciem;
