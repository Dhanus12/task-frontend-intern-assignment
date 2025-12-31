import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [msg, setMsg] = useState("");

  const role = localStorage.getItem("role"); // ✅ already correct

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    try {
      await API.post("/tasks", { title });
      setTitle("");
      loadTasks();
      setMsg("✅ Task added");
    } catch {
      setMsg("❌ Error adding task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      loadTasks();
      setMsg("🗑️ Task deleted");
    } catch (error) {
      if (error.response?.status === 403) {
        setMsg("❌ Only admin can delete tasks");
      } else {
        setMsg("❌ Failed to delete task");
      }
    }
  };

  return (
    <>
      {/* ✅ Navbar added */}
      <Navbar />

      <div className="dashboard">
        <h2>Dashboard</h2>

        {msg && <p className="msg">{msg}</p>}

        <div className="task-input">
          <input
           type="text"
            placeholder="New task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul className="task-list">
          {tasks.map((t) => (
            <li key={t._id} className="task-item">
              {t.title}

              {/* ✅ Admin-only delete button (UI only) */}
              {role === "admin" && (
                <button onClick={() => deleteTask(t._id)}>❌</button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Dashboard;
