import { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router";

function Register() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    preferredCity: ""
  });
  const navigate = useNavigate();
  const [error, setError] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.post("/api/auth/register", {
      fullName: form.fullName,
      email: form.email,
      password: form.password,
      city: form.preferredCity
    });
    alert("Registration successful!");
    navigate("/");
  } catch (err) {
    console.error(err);
    alert("Registration failed. Maybe email is already used.");
  }
};


  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        
        <input
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          style={{ marginBottom: "10px", padding: "8px" }}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ marginBottom: "10px", padding: "8px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ marginBottom: "10px", padding: "8px" }}
        />

        <input
          placeholder="Preferred City"
          value={form.preferredCity}
          onChange={(e) => setForm({ ...form, preferredCity: e.target.value })}
          style={{ marginBottom: "10px", padding: "8px" }}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ padding: "10px" }}>Register</button>
      </form>
    </div>
  );
}

export default Register;
