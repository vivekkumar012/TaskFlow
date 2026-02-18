import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "../task/TaskCard";
import api from "../../api/axios";

export default function ListColumn({
  list,
  onCreateTask,
  onDeleteList,
  onTaskClick,
  onReload,
}) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [editTitle, setEditTitle] = useState(false);
  const [listTitle, setListTitle] = useState(list.title);

  const { setNodeRef, isOver } = useDroppable({ id: list._id });

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreateTask(list._id, { title, priority });
    setTitle("");
    setShowAdd(false);
  };

  const handleUpdateTitle = async () => {
    if (listTitle.trim() && listTitle !== list.title) {
      await api.put(`/lists/${list._id}`, { title: listTitle });
      onReload();
    }
    setEditTitle(false);
  };

  return (
    <div
      style={{
        minWidth: 280,
        width: 280,
        background: "#ebecf0",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        maxHeight: "calc(100vh - 160px)",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {editTitle ? (
          <input
            autoFocus
            value={listTitle}
            onChange={(e) => setListTitle(e.target.value)}
            onBlur={handleUpdateTitle}
            onKeyDown={(e) => e.key === "Enter" && handleUpdateTitle()}
            style={{
              fontSize: 15,
              fontWeight: 700,
              border: "1px solid #0052cc",
              borderRadius: 4,
              padding: "2px 6px",
              width: "80%",
            }}
          />
        ) : (
          <h3
            onClick={() => setEditTitle(true)}
            style={{
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              flex: 1,
            }}
          >
            {list.title}{" "}
            <span style={{ fontWeight: 400, color: "#666", fontSize: 13 }}>
              ({list.tasks.length})
            </span>
          </h3>
        )}
        <button
          onClick={() => onDeleteList(list._id)}
          style={{
            background: "none",
            color: "#999",
            fontSize: 18,
            lineHeight: 1,
            padding: "0 4px",
          }}
        >
          ×
        </button>
      </div>

      {/* Tasks */}
      <div
        ref={setNodeRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "0 8px",
          background: isOver ? "#d4e0f7" : "transparent",
          transition: "background 0.2s",
          borderRadius: 6,
        }}
      >
        <SortableContext
          items={list.tasks.map((t) => t._id)}
          strategy={verticalListSortingStrategy}
        >
          {list.tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onClick={() => onTaskClick(task)}
            />
          ))}
        </SortableContext>
      </div>

      {/* Add Task */}
      <div style={{ padding: 8 }}>
        {showAdd ? (
          <form
            onSubmit={handleAddTask}
            style={{ background: "#fff", borderRadius: 8, padding: 12 }}
          >
            <input
              autoFocus
              style={{
                display: "block",
                width: "100%",
                padding: "8px 10px",
                border: "1px solid #ddd",
                borderRadius: 6,
                marginBottom: 8,
                fontSize: 13,
              }}
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <select
              style={{
                display: "block",
                width: "100%",
                padding: "6px 10px",
                border: "1px solid #ddd",
                borderRadius: 6,
                marginBottom: 10,
                fontSize: 13,
              }}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  padding: 8,
                  background: "#0052cc",
                  color: "#fff",
                  borderRadius: 6,
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                style={{
                  flex: 1,
                  padding: 8,
                  background: "#f4f5f7",
                  borderRadius: 6,
                  fontSize: 13,
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowAdd(true)}
            style={{
              width: "100%",
              padding: "8px 12px",
              background: "none",
              color: "#5e6c84",
              borderRadius: 6,
              textAlign: "left",
              fontSize: 13,
            }}
          >
            + Add a card
          </button>
        )}
      </div>
    </div>
  );
}
