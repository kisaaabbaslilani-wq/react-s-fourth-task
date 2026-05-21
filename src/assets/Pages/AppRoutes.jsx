import { Routes, Route } from "react-router-dom";

import Signup from "./Signup";
import Login from "./Login";
import Dashboard from "./dashboard";
import ErrorPage from "./ErrorPage";
import ProtectedRoute from "./ProtectedRoute";
import CreateBlog from "./CreateBlog";
import EditBlog from "./EditBlog";
import Home from "./home";


function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/Home"
        element={<Home />}
      />
      <Route
        path="/login"
        element={<Login />}
      />
        <Route
        path="*"
        element={<ErrorPage />}
      />
      <Route path="/CreateBlog" element={<CreateBlog />} />

      <Route path="/edit/:id" element={<EditBlog />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />


    </Routes>
  );
}

export default AppRoutes;