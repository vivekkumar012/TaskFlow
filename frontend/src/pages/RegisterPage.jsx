import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../store/slices/authSlice";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(register(form));
    if (res.meta.requestStatus === "fulfilled") navigate("/");
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0052cc",
  };
  const cardStyle = {
    background: "#fff",
    padding: 40,
    borderRadius: 12,
    width: 380,
    boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
  };
  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "10px 14px",
    marginBottom: 14,
    border: "1px solid #ddd",
    borderRadius: 6,
    fontSize: 14,
  };
  const btnStyle = {
    width: "100%",
    padding: 12,
    background: "#0052cc",
    color: "#fff",
    borderRadius: 6,
    fontSize: 15,
    fontWeight: 600,
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ marginBottom: 24, color: "#0052cc" }}>Create Account</h2>
        {error && <p style={{ color: "red", marginBottom: 12 }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            style={inputStyle}
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            style={inputStyle}
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            style={inputStyle}
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button style={btnStyle} disabled={loading}>
            {loading ? "Creating..." : "Register"}
          </button>
        </form>
        <p style={{ marginTop: 16, textAlign: "center" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#0052cc" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
