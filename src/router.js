import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./components/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Dashboard from "./components/Dashboard";
import AddIntake from "./components/Water/AddIntake";
import Difference from "./components/Water/Difference";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },               
      { path: "login", element: <Login /> },            
      { path: "register", element: <Register /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "add", element: <AddIntake /> },
      { path: "difference", element: <Difference /> },
    ]
  }
]);

export default router;
