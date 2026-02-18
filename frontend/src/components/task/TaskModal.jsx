import { useState } from "react";

export default function TaskModal({
  task,
  boardMembers,
  onClose,
  onUpdate,
  onDelete,
}) {
  const [form, setForm] = useState({
    title: task.title,
    description: task.description || "",
    priority: task.priority || "medium",
    dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
    labels: (task.labels || []).join(", "),
    assignees: (task.assignees || []).map((a) => a._id),
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onUpdate(task._id, {
      ...form,
      labels: form.labels
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean),
    });
    setSaving(false);
  };

  const toggleAssignee = (userId) => {
    setForm((f) => ({
      ...f,
      assignees: f.assignees.includes(userId)
        ? f.assignees.filter((id) => id !== userId)
        : [...f.assignees, userId],
    }));
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          width: 560,
          maxHeight: "85vh",
          overflowY: "auto",
          padding: 32,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 20,
          }}
        >
          <h3 style={{ fontSize: 18, fontWeight: 700 }}>Edit Task</h3>
          <button
            onClick={onClose}
            style={{ background: "none", fontSize: 22, color: "#999" }}
          >
            ×
          </button>
        </div>

        <label style={lStyle}>Title</label>
        <input
          style={iStyle}
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <label style={lStyle}>Description</label>
        <textarea
          style={{ ...iStyle, height: 100, resize: "vertical" }}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div>
            <label style={lStyle}>Priority</label>
            <select
              style={iStyle}
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label style={lStyle}>Due Date</label>
            <input
              type="date"
              style={iStyle}
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            />
          </div>
        </div>

        <label style={lStyle}>Labels (comma-separated)</label>
        <input
          style={iStyle}
          placeholder="bug, feature, urgent"
          value={form.labels}
          onChange={(e) => setForm({ ...form, labels: e.target.value })}
        />

        <label style={lStyle}>Assignees</label>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 20,
          }}
        >
          {boardMembers?.map((member) => (
            <div
              key={member._id}
              onClick={() => toggleAssignee(member._id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 12px",
                borderRadius: 20,
                background: form.assignees.includes(member._id)
                  ? "#0052cc"
                  : "#f4f5f7",
                color: form.assignees.includes(member._id) ? "#fff" : "#172b4d",
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: form.assignees.includes(member._id)
                    ? "rgba(255,255,255,0.3)"
                    : "#ddd",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {member.name?.[0]?.toUpperCase()}
              </div>
              {member.name}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              flex: 1,
              padding: 12,
              background: "#0052cc",
              color: "#fff",
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={() => {
              if (confirm("Delete this task?")) onDelete(task._id);
            }}
            style={{
              padding: "12px 20px",
              background: "#FF5630",
              color: "#fff",
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

const lStyle = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  color: "#5e6c84",
  marginBottom: 6,
  textTransform: "uppercase",
  letterSpacing: 0.5,
};
const iStyle = {
  display: "block",
  width: "100%",
  padding: "8px 12px",
  border: "1px solid #ddd",
  borderRadius: 6,
  marginBottom: 16,
  fontSize: 14,
};
