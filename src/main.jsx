import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router";
import { Provider } from 'react-redux'
import { store } from "./store";
import routes from "./routes";

const root = document.getElementById("root");
const router = createBrowserRouter(routes);

ReactDOM.createRoot(root).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
