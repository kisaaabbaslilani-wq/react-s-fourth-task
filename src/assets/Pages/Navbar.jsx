import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav-Link" aria-label="Main">
      <ul className="nav-ul">

        <li>
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/users" className="nav-link">
            Users
          </NavLink>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;