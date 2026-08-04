import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as EmailValidator from 'email-validator';


function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check empty fields
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!EmailValidator.validate(email)){
      setError("Invalid email address.");
      return;
    }

    console.log('EmailValidator.validate(email) - ', EmailValidator.validate(email))
    

    // Check passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Get users from local storage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const userExists = users.find((user) => user.email === email);

    if (userExists) {
      setError("Email already registered.");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };

    // Save user
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-indigo-100 to-pink-100 px-6 py-10">
      <div className="w-full max-w-2xl min-h-[450px] bg-white rounded-3xl shadow-2xl p-12 flex flex-col justify-center">

        <h2 className="text-6xl font-bold text-center text-purple-700 mb-2">
          Register
        </h2>

        <form onSubmit={handleSubmit}>

          <label className="block mb-2 text-2xl">Name</label>
          <input
            type="text"
            className="w-full h-8 border p-4 rounded mb-4"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
          />

          <label className="block mb-2 text-2xl">Email</label>
          <input
            type="email"
            className="w-full h-8 border p-2 rounded mb-4"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />

          <label className="block mb-2 text-2xl">Password</label>
          <input
            type="password"
            className="w-full h-8 border p-2 rounded mb-4"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />

          <label className="block mb-2 text-2xl">Confirm Password</label>
          <input
            type="password"
            className="w-full h-8 border p-2 rounded mb-4"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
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
            Register
          </button>

        </form>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-purple-700 font-semibold ml-1"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
