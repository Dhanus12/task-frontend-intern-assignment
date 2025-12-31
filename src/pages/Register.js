import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "../styles/auth.css";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // default
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault(); // 🔑 important
    try {
      await API.post("/auth/register", form);
      setMsg("✅ Registered successfully. Please login.");
    } catch (err) {
      setMsg(err.response?.data?.message || "❌ Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>

      <form onSubmit={register}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <button type="submit">Register</button>
      </form>

      <p>{msg}</p>
      <Link to="/login">Already have an account?</Link>
    </div>
  );
};

export default Register;
