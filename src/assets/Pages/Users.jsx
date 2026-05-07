import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Users() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    axios
      .get("https://jsonplaceholder.typicode.com/users")

      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })

      .catch(() => {
        setError("Failed to fetch users");
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>

      <h1>Users List</h1>

      {
        users.map((user) => (
          <div key={user.id}>

            <h3>{user.name}</h3>

            <p>{user.email}</p>

            <Link to={`/users/${user.id}`}>
              View Details
            </Link>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default Users;