import React, { useContext } from "react";
import Themecontext from "./Themecontext";

function Home() {
  const { theme, setTheme } = useContext(Themecontext);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-md-4 mx-auto">
          <div
            className={`card ${
              theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"
            }`}
          >
            <div className="card-body">
              <h1>This is context API</h1>

            
              <button className="btn btn-primary mt-2" onClick={toggleTheme}>
                Toggle Theme (Current: {theme})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;