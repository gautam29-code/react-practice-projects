import React, { useContext } from "react";
import Themecontext from "./Themecontext";

export default function Nav() {
  const { theme } = useContext(Themecontext);

  return (
    <section style={{ padding: 20 }}>
      <h2>Home</h2>
      <p>Current theme from context: {theme}</p>
    </section>
  );
}



