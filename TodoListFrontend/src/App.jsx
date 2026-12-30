
import { useEffect, useState } from "react";

import {
    getTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask
} from "./services/taskApi";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";

import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getTasks({
                search: search.trim() || undefined,
                status: status || undefined,
                limit: 100
            });

            setTasks(response.tasks);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to fetch tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchTasks();
        }, 300);

        return () => clearTimeout(timer);

    }, [search, status]);


const handleAddTask = async (taskData) => {
        try {
            setSaving(true);
            setError("");

            const response = await createTask(taskData);

            setTasks(prev => {
                const matchesStatus =
                    !status || response.data.status === status;

                const matchesSearch =
                    !search ||
                    response.data.title.toLowerCase()
                        .includes(search.toLowerCase()) ||
                    response.data.description.toLowerCase()
                        .includes(search.toLowerCase());

                return matchesStatus && matchesSearch
                    ? [response.data, ...prev]
                    : prev;
            });

            setMessage("Task added successfully");

            return true;

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create task"
            );

            return false;

        } finally {
            setSaving(false);
        }
    };

const handleUpdateTask = async (id, data) => {
        try {
            setError("");

            const response = await updateTask(id, data);

            setTasks(prev =>
                prev.map(task =>
                    task._id === id ? response.data : task
                )
            );

            setMessage("Task updated successfully");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update task"
            );
        }
    };

const handleStatusChange = async (id, newStatus) => {
        try {
            setError("");

            const response = await updateTaskStatus(
                id,
                newStatus
            );

            const updatedTask = response.data;

            setTasks(prev =>
                prev
                    .map(task =>
                        task._id === id ? updatedTask : task
                    )
                    .filter(task =>
                        !status || task.status === status
                    )
            );

            setMessage("Status updated successfully");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update status"
            );
        }
    };

const handleDeleteTask = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        try {
            setError("");

            await deleteTask(id);

            setTasks(prev =>
                prev.filter(task => task._id !== id)
            );

            setMessage("Task deleted successfully");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete task"
            );
        }
    };

return (
        <div className="app-container">

            <header>
                <h1>My To-Do List</h1>
                <p>Organize your daily tasks</p>
            </header>

            <TaskForm
                onAddTask={handleAddTask}
                loading={saving}
            />

            <div className="task-controls">

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Tasks</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>

            </div>

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {message && (
                <p className="success-message" role="status">
                    {message}
                </p>
            )}

            <section>

                <h2>Your Tasks ({tasks.length})</h2>

                {loading ? (
                    <p>Loading tasks...</p>
                ) : (
                    <TaskList
                        tasks={tasks}
                        onUpdate={handleUpdateTask}
                        onDelete={handleDeleteTask}
                        onStatusChange={handleStatusChange}
                    />
                )}

            </section>

        </div>
    );
}

export default App;
