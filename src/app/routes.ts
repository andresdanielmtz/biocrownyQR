import { createBrowserRouter } from "react-router";
import Login from "./screens/Login";
import Dashboard from "./screens/Dashboard";
import Scanner from "./screens/Scanner";
import ScanResult from "./screens/ScanResult";
import History from "./screens/History";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/scanner",
    Component: Scanner,
  },
  {
    path: "/scan-result",
    Component: ScanResult,
  },
  {
    path: "/history",
    Component: History,
  },
]);
