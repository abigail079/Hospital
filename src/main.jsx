import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import Login from "./Login.jsx";
import "./index.css";

function Root() {
  const [loggedIn, setLoggedIn] = useState(false);
  return loggedIn
    ? <App />
    : <Login onLogin={() => setLoggedIn(true)} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<Root />);