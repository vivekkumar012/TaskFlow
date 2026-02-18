import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const priorityColors = { low: "#36B37E", medium: "#FF991F", high: "#FF5630" };

export default function TaskCard({ task, onClick, isDragging }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={onClick}
      style={{
        ...style,
        background: "#fff",
        borderRadius: 8,
        padding: "10px 14px",
        marginBottom: 8,
        boxShadow: isDragging
          ? "0 8px 24px rgba(0,0,0,0.2)"
          : "0 1px 4px rgba(0,0,0,0.1)",
        cursor: "grab",
        borderLeft: `4px solid ${priorityColors[task.priority] || "#ddd"}`,
        userSelect: "none",
      }}
    >
      {task.labels?.length > 0 && (
        <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
          {task.labels.map((l) => (
            <span
              key={l}
              style={{
                background: "#0052cc",
                color: "#fff",
                fontSize: 10,
                padding: "2px 6px",
                borderRadius: 10,
              }}
            >
              {l}
            </span>
          ))}
        </div>
      )}
      <p
        style={{
          fontSize: 14,
          fontWeight: 500,
          color: "#172b4d",
          marginBottom: 6,
        }}
      >
        {task.title}
      </p>
      {task.dueDate && (
        <p
          style={{
            fontSize: 11,
            color: new Date(task.dueDate) < new Date() ? "#FF5630" : "#5e6c84",
          }}
        >
          📅 {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}
      {task.assignees?.length > 0 && (
        <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
          {task.assignees.map((a) => (
            <div
              key={a._id}
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: "#0052cc",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {a.name?.[0]?.toUpperCase()}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
