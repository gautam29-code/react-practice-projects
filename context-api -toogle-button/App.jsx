
import React, { useState } from "react";
import Home from "./component/Home";
import Nav from "./component/Navbar";
import Themecontext from "./component/Themecontext";

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <Themecontext.Provider value={{ theme, setTheme }}>
      <Nav />
      <Home />
    </Themecontext.Provider>
  );
}

export default App;
