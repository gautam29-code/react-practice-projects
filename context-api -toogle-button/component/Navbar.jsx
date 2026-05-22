import { useContext } from "react";
import Themecontext from "./Themecontext";

function Nav() {
  const { theme } = useContext(Themecontext);

  return (
    <>
      <nav
        className={`navbar ${
          theme === "dark" ? "navbar-dark bg-dark" : "navbar-light bg-light"
        }`}
      >
        <span className="navbar-brand mb-0 h1">Home Page - Theme: {theme}</span>
      </nav>
    </>
  );
}

export default Nav;

