import { useEffect, useCallback, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import ListColumn from "../components/list/ListColumn";
import TaskCard from "../components/task/TaskCard";
import TaskModal from "../components/task/TaskModal";
import api from "../api/axios";
import { io } from "socket.io-client";

export default function BoardPage() {
  const { id } = useParams();
  const { token } = useSelector((s) => s.auth);
  const [board, setBoard] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [activeTask, setActiveTask] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [newListTitle, setNewListTitle] = useState("");
  const [showAddList, setShowAddList] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  );

  const loadBoard = useCallback(async () => {
    const { data } = await api.get(`/boards/${id}`);
    setBoard(data);
  }, [id]);

  useEffect(() => {
    let active = true;
    api.get(`/boards/${id}`).then(({ data }) => {
      if (active) setBoard(data);
    });
    return () => {
      active = false;
    };
  }, [id]);

  // Socket.io real-time
  useEffect(() => {
    if (!token) return;
    const socket = io(import.meta.env.VITE_SOCKET_URL, { auth: { token } });
    socket.emit("join-board", id);

    socket.on("task:created", () => loadBoard());
    socket.on("task:updated", () => loadBoard());
    socket.on("task:deleted", () => loadBoard());
    socket.on("task:moved", () => loadBoard());
    socket.on("list:created", () => loadBoard());
    socket.on("list:updated", () => loadBoard());
    socket.on("list:deleted", () => loadBoard());

    return () => {
      socket.emit("leave-board", id);
      socket.disconnect();
    };
  }, [id, token, loadBoard]);

  const handleAddList = async (e) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;
    await api.post(`/boards/${id}/lists`, { title: newListTitle, board: id });
    setNewListTitle("");
    setShowAddList(false);
    loadBoard();
  };

  const handleCreateTask = async (listId, taskData) => {
    await api.post(`/lists/${listId}/tasks`, { ...taskData, board: id });
    loadBoard();
  };

  const handleUpdateTask = async (taskId, data) => {
    await api.put(`/tasks/${taskId}`, data);
    loadBoard();
    setSelectedTask(null);
  };

  const handleDeleteTask = async (taskId) => {
    await api.delete(`/tasks/${taskId}`);
    setSelectedTask(null);
    loadBoard();
  };

  const handleDeleteList = async (listId) => {
    if (!confirm("Delete this list and all its tasks?")) return;
    await api.delete(`/lists/${listId}`);
    loadBoard();
  };

  const handleDragStart = ({ active }) => {
    for (const list of board.lists) {
      const task = list.tasks.find((t) => t._id === active.id);
      if (task) {
        setActiveTask(task);
        break;
      }
    }
  };

  const handleDragEnd = async ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;
    const activeTaskId = active.id;
    const overId = over.id;

    // Find source list
    let sourceList = null;
    let destList = null;
    for (const list of board.lists) {
      if (list.tasks.find((t) => t._id === activeTaskId)) sourceList = list;
      if (list._id === overId || list.tasks.find((t) => t._id === overId))
        destList = list;
    }
    if (!sourceList || !destList) return;
    if (sourceList._id === destList._id && activeTaskId === overId) return;

    const position = destList.tasks.findIndex((t) => t._id === overId);
    await api.put(`/tasks/${activeTaskId}/move`, {
      listId: destList._id,
      position: position >= 0 ? position : destList.tasks.length,
    });
    loadBoard();
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQ.trim()) {
      setSearchResults(null);
      return;
    }
    const { data } = await api.get(`/boards/${id}/tasks/search?q=${searchQ}`);
    setSearchResults(data.tasks);
  };

  if (!board) return <div style={{ padding: 32 }}>Loading board...</div>;

  return (
    <div
      style={{ minHeight: "100vh", background: board.background || "#0052cc" }}
    >
      {/* Board Header */}
      <div
        style={{
          padding: "16px 24px",
          background: "rgba(0,0,0,0.2)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>{board.title}</h2>
        <span style={{ opacity: 0.8, fontSize: 14 }}>
          {board.members?.length} members
        </span>
        <form
          onSubmit={handleSearch}
          style={{ marginLeft: "auto", display: "flex", gap: 8 }}
        >
          <input
            placeholder="Search tasks..."
            value={searchQ}
            onChange={(e) => {
              setSearchQ(e.target.value);
              if (!e.target.value) setSearchResults(null);
            }}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              border: "none",
              fontSize: 13,
              width: 200,
            }}
          />
          <button
            type="submit"
            style={{
              padding: "6px 14px",
              borderRadius: 6,
              background: "#fff",
              color: "#0052cc",
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            Search
          </button>
          {searchResults && (
            <button
              type="button"
              onClick={() => {
                setSearchResults(null);
                setSearchQ("");
              }}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                background: "rgba(255,255,255,0.2)",
                color: "#fff",
                fontSize: 13,
              }}
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {/* Search Results */}
      {searchResults && (
        <div style={{ padding: "16px 24px", background: "rgba(0,0,0,0.15)" }}>
          <h3 style={{ color: "#fff", marginBottom: 12 }}>
            Search Results ({searchResults.length})
          </h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {searchResults.map((task) => (
              <div
                key={task._id}
                onClick={() => setSelectedTask(task)}
                style={{
                  background: "#fff",
                  padding: "12px 16px",
                  borderRadius: 8,
                  cursor: "pointer",
                  minWidth: 200,
                  maxWidth: 280,
                }}
              >
                <p style={{ fontWeight: 600 }}>{task.title}</p>
                <p style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
                  {task.priority}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lists */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div
          style={{
            display: "flex",
            gap: 16,
            padding: 24,
            overflowX: "auto",
            alignItems: "flex-start",
            minHeight: "calc(100vh - 120px)",
          }}
        >
          {board.lists.map((list) => (
            <ListColumn
              key={list._id}
              list={list}
              onCreateTask={handleCreateTask}
              onDeleteList={handleDeleteList}
              onTaskClick={setSelectedTask}
              onReload={loadBoard}
            />
          ))}

          {/* Add List */}
          <div style={{ minWidth: 280 }}>
            {showAddList ? (
              <form
                onSubmit={handleAddList}
                style={{ background: "#fff", borderRadius: 10, padding: 16 }}
              >
                <input
                  autoFocus
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: 6,
                    marginBottom: 10,
                    fontSize: 14,
                  }}
                  placeholder="List title"
                  value={newListTitle}
                  onChange={(e) => setNewListTitle(e.target.value)}
                />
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
                    }}
                  >
                    Add List
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddList(false)}
                    style={{
                      flex: 1,
                      padding: 8,
                      background: "#f4f5f7",
                      borderRadius: 6,
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => setShowAddList(true)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  background: "rgba(255,255,255,0.25)",
                  color: "#fff",
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: 15,
                  textAlign: "left",
                }}
              >
                + Add a list
              </button>
            )}
          </div>

          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
          </DragOverlay>
        </div>
      </DndContext>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          boardMembers={board.members}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
}
