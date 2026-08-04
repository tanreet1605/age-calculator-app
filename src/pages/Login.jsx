import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import * as EmailValidator from 'email-validator';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if fields are empty
    if (email === "" || password === "") {
      setError("Please fill in all fields.");
      return;
    }

    if (!EmailValidator.validate(email)){
      setError("Invalid email address.");
      return;
    }

    console.log('EmailValidator.validate(email) - ', EmailValidator.validate(email))

    // Get users from local storage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user exists
    const user = users.find(
      (item) =>
        item.email === email && item.password === password
    );

    if (user) {
      login(user);
      navigate("/dashboard");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-indigo-100 to-pink-100 px-6 py-10">
      <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-12 w-full max-w-lg min-h-[350px] flex flex-col justify-center fade-in">

        <h2 className="text-6xl font-bold text-center text-purple-700 mb-4">
          Login
        </h2>

        <form onSubmit={handleSubmit}>

          <label className="block mb-2 text-3xl">Email</label>
          <input
            type="email"
            className="w-full h-8 border p-4 rounded mb-4"
            placeholder="Enter email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />

          <label className="block mb-2 text-2xl">Password</label>
          <input
            type="password"
            className="w-full h-8 border p-4 rounded mb-4"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />

          {error && (
            <p className="text-red-500 text-sm mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full h-8 bg-purple-600 text-white p-4 rounded-xl font-semibold hover:bg-purple-700 transition duration-300"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-purple-700 font-semibold ml-1"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;