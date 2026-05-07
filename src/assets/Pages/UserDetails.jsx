import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function UserDetails() {

  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)

      .then((response) => {
        setUser(response.data);
        setLoading(false);
      })

      .catch(() => {
        setError("Failed to fetch user");
        setLoading(false);
      });

  }, [id]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>

      <h1>User Details</h1>

      <h3>Name: {user.name}</h3>

      <h3>Email: {user.email}</h3>

      <h3>Phone: {user.phone}</h3>

      <h3>Website: {user.website}</h3>

    </div>
  );
}

export default UserDetails;