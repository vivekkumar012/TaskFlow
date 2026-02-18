import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { logout } from "../../store/slices/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((s) => s.auth);

  if (!token) return null;

  return (
    <nav
      style={{
        background: "#0052cc",
        color: "#fff",
        padding: "0 24px",
        height: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: 20,
          fontWeight: 800,
          color: "#fff",
          letterSpacing: -0.5,
        }}
      >
        TaskCollab
      </Link>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 14, opacity: 0.9 }}>👋 {user?.name}</span>
        <button
          onClick={() => {
            dispatch(logout());
            navigate("/login");
          }}
          style={{
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            padding: "6px 14px",
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
