import "./index.css";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./Layout/Root";
import Dashboard from "./Layout/Dashboard";
import CallLogs from "./Page/CallLogs";
import Appointments from "./Page/Appointments";
import Settings from "./Page/Settings/Settings";
import Profile from "./Page/Settings/Profile";
import EditPorile from "./Page/Settings/EditPorile";
import PasswordSetting from "./Page/Settings/PasswordSetting";

const router = createBrowserRouter([


 {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Dashboard></Dashboard> },
      { path: "calllogs", element: <CallLogs></CallLogs> },
      { path: "appointments", element: <Appointments></Appointments> },

      {
        path: "settings",
        element: <Settings></Settings>,
        children: [
          { index: true, element: <Profile></Profile> },

          {
            path: "profile",
            element: <Profile></Profile>,
            children: [
              { path: "edit", element: <EditPorile></EditPorile> },
            ],
          },

          {
            path: "password",
            element: <PasswordSetting></PasswordSetting>,
          },
        ],
      },
    ],
  },
  
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(<RouterProvider router={router} />);
