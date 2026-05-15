import { signOut } from "firebase/auth";
import { auth } from "./firebase.config";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const user = auth.currentUser;

  const navigate = useNavigate();

  const handleLogout = async () => {

    try {

      await signOut(auth);

      alert("Logged Out Successfully");

      navigate("/login");

    } catch (error) {

      console.log(error.message);
    }
  };

  return (
    <div className="page">

      <h1>Dashboard</h1>

      <p>{user?.email}</p>

      <button onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
}

export default Dashboard;