import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { UsersProvider } from "./context/UsersProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
   <BrowserRouter>
    <UsersProvider>
      <App />
    </UsersProvider>
  </BrowserRouter>
  </React.StrictMode>
);