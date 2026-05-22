import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Parent } from "./component/Parent";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
      <Parent/>
  </React.StrictMode>
);
