import React, { useState } from "react";
import Dashboard from "./component/Dashboard";
import Home from "./component/Home";
import Movies from "./component/Movies";
import Movieslist from "./component/Movieslist";

function App() {
  const [movies, setMovies] = useState([
    { id: 1, name: "leo" },
    { id: 2, name: "bahubali" },
    { id: 3, name: "super30" }
  ]);

  return (
    <>
      <Dashboard>
        <Home>
          <Movies>
            {movies.map(movie => (
              <Movieslist key={movie.id} movie={movie}/>
            ))}
          </Movies>
        </Home>
      </Dashboard>
    </>
  );
}

export default App;
