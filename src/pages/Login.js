import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
   localStorage.setItem("token", res.data.token);
localStorage.setItem("role", res.data.user.role);
localStorage.setItem("name", res.data.user.name);


      navigate("/dashboard");
    } catch {
      setMsg("❌ Invalid credentials");
    }
  };

  return (
  <div className="auth-container">
    <h2>Login</h2>
    <form onSubmit={submit}>
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      /><br />
      <button>Login</button>
    </form>
    <p>{msg}</p>
    <Link to="/register">Create account</Link>
  </div>
);

};

export default Login;
