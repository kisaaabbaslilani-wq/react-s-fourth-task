import { Routes, Route } from "react-router-dom";

import Home from "./Home";
import Users from "./Users";
import UserDetails from "./UserDetails";
import ErrorPage from "./ErrorPage";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/users" element={<Users />} />
      <Route path="/users/:id" element={<UserDetails />} />

      <Route path="*" element={<ErrorPage />} />

    </Routes>
  );
}

export default AppRoutes;