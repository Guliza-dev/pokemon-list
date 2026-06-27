import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    async function getPokemon() {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
      );
      const data = await response.json();

      const result = await Promise.all(
        data.results.map(async (item) => {
          const res = await fetch(item.url);
          const details = await res.json();

          return {
            name: details.name,
            image: details.sprites.front_default,
          };
        })
      );

      setPokemon(result);
    }

    getPokemon();
  }, []);

  return (
    <div className="container">
      <h1>Pokemon List</h1>

      <div className="grid">
        {pokemon.map((item) => (
          <div className="card" key={item.name}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;