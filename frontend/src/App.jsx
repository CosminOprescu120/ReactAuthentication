import "./App.css";
import { Card } from "./components/Card";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { CardTable } from "./components/CardTable";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Card />,
    errorElement: <div>404 Not Found</div>,
  },
  {
    path: "/cards",
    element: (
      <ProtectedRoute>
        <CardTable />
      </ProtectedRoute>
    ),
    errorElement: <div>404 Not Found</div>,
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <div>404 Not Found</div>,
  },
  {
    path: "/register",
    element: <Register />,
    errorElement: <div>404 Not Found</div>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
