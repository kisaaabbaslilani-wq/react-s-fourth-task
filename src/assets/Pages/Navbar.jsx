import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">
        KisaAuth 
      </h2>

      <div className="nav-links">

        <Link to="/signup">
          Signup
        </Link>
        <Link to="/CreateBlog">
          CreateBlog
        </Link>

        <Link to="/login">
          Login
        </Link>

         <Link to="/Home">
          Home
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;