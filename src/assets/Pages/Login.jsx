import { useState } from "react";

import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import {
  auth,
  googleProvider,
  githubProvider,
} from "./firebase.config";

import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // EMAIL LOGIN
  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      console.log(userCredential.user);

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error.message);

      if (error.code === "auth/invalid-credential") {

        setError("Invalid email or password");

      } else {

        setError(error.message);
      }
    }
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {

    try {

      const result =
        await signInWithPopup(
          auth,
          googleProvider
        );

      console.log(result.user);

      alert("Google Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error.message);

      setError(error.message);
    }
  };

  // GITHUB LOGIN
  const handleGithubLogin = async () => {

    try {

      const result =
        await signInWithPopup(
          auth,
          githubProvider
        );

      console.log(result.user);

      alert("GitHub Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error.message);

      setError(error.message);
    }
  };

  return (
    <div className="page">

      <h1>Login</h1>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (
          <p className="error-text">
            {error}
          </p>
        )}

        <button type="submit">
          Login
        </button>

      </form>

      <button
        onClick={handleGoogleLogin}
        className="google-btn"
      >
        Continue With Google
      </button>

      <button
        onClick={handleGithubLogin}
        className="github-btn"
      >
        Continue With GitHub
      </button>

    </div>
  );
}

export default Login;