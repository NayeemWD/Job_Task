import './index.css'
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
     children: [
      { index: true, element: <h1>Home page</h1> },
      { path: "/about", element: <h1>About page</h1> },
    ],
  },

]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
