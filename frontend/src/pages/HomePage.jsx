import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchBoards,
  createBoard,
  deleteBoard,
} from "../store/slices/boardSlice";

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { boards, loading } = useSelector((s) => s.boards);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    background: "#0052cc",
  });

  useEffect(() => {
    dispatch(fetchBoards());
  }, [dispatch]);

  const handleCreate = async (e) => {
    e.preventDefault();
    await dispatch(createBoard(form));
    setShowForm(false);
    setForm({ title: "", description: "", background: "#0052cc" });
  };

  const colors = [
    "#0052cc",
    "#0079BF",
    "#70B500",
    "#FF5630",
    "#FF991F",
    "#6554C0",
  ];

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 32,
        }}
      >
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>My Boards</h1>
        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "#0052cc",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: 6,
            fontWeight: 600,
          }}
        >
          + New Board
        </button>
      </div>

      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 32,
              borderRadius: 12,
              width: 420,
            }}
          >
            <h3 style={{ marginBottom: 20 }}>Create Board</h3>
            <form onSubmit={handleCreate}>
              <input
                style={iStyle}
                placeholder="Board title *"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <textarea
                style={{ ...iStyle, height: 80, resize: "vertical" }}
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
              <div style={{ marginBottom: 16 }}>
                <label
                  style={{
                    fontSize: 13,
                    color: "#666",
                    marginBottom: 8,
                    display: "block",
                  }}
                >
                  Background Color
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  {colors.map((c) => (
                    <div
                      key={c}
                      onClick={() => setForm({ ...form, background: c })}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        background: c,
                        cursor: "pointer",
                        border:
                          form.background === c
                            ? "3px solid #000"
                            : "3px solid transparent",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: 10,
                    background: "#0052cc",
                    color: "#fff",
                    borderRadius: 6,
                    fontWeight: 600,
                  }}
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={{
                    flex: 1,
                    padding: 10,
                    background: "#f4f5f7",
                    borderRadius: 6,
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          {boards.map((board) => (
            <div
              key={board._id}
              style={{
                background: board.background,
                borderRadius: 10,
                padding: 20,
                height: 120,
                cursor: "pointer",
                position: "relative",
                color: "#fff",
              }}
              onClick={() => navigate(`/board/${board._id}`)}
            >
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
                {board.title}
              </h3>
              <p style={{ fontSize: 13, opacity: 0.85 }}>
                {board.members?.length} members
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm("Delete this board?"))
                    dispatch(deleteBoard(board._id));
                }}
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  background: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontSize: 12,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const iStyle = {
  display: "block",
  width: "100%",
  padding: "10px 14px",
  marginBottom: 14,
  border: "1px solid #ddd",
  borderRadius: 6,
  fontSize: 14,
};
