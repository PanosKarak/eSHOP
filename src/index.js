import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import reducer, { initialState } from "./Reducer";
import { StateProvider } from "./StateProvider";
import { ProductsProvider } from "./ProductsProvider";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StateProvider initialState={initialState} reducer={reducer}>
    <ProductsProvider>
      <App />
    </ProductsProvider>
  </StateProvider>
);
