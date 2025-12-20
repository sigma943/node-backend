import { useState } from "react";
import "./AddMovie.css";

function AddMovie() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    year: "",
    director: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log(event.form);
    console.log(formData);

    try {
        const result = await fetch("http://localhost:3000/api/movie", 
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        }
    );

    if(result.status !== 201) {
        console.error("Wrong status");
        return;
    }

    const newMovie = await result.json();
    console.log(newMovie);

    } catch (e) {
        console.log(e.message);
        alert("Coś poszło nie tak :(");
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <h1>Dodaj Film</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          type="text"
          placeholder="Tytuł filmu"
          value={formData.title}
          onChange={handleChange}
          required
        ></input>
        <textarea
          name="description"
          placeholder="Opis filmu"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>
        <input
          name="year"
          type="number"
          placeholder="Rok produkcji"
          value={formData.year}
          onChange={handleChange}
          required
        ></input>
        <input
          name="director"
          type="text"
          placeholder="Reżyser"
          value={formData.director}
          onChange={handleChange}
          required
        ></input>

        <button type="submit">Dodaj film</button>
      </form>
    </>
  );
}

export default AddMovie;
