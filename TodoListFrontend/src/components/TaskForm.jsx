
import { useState } from "react";
import { taskSchema } from "../validations/taskSchema";

function TaskForm({ onAddTask, loading }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [errors, setErrors] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();

        const taskData = {
            title,
            description,
            dueDate
        };

        const result = taskSchema.safeParse(taskData);

        if (!result.success) {
            const fieldErrors = {};

            result.error.issues.forEach((issue) => {
                const field = issue.path[0];
                fieldErrors[field] = issue.message;
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});

        try {
            const success = await onAddTask(result.data);

            if (success) {
                setTitle("");
                setDescription("");
                setDueDate("");
            }
        } catch (error) {
            console.error("Failed to add task:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">

  
            <div>
                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={100}
                    required
                />

                {errors.title && (
                    <p className="error-message">
                        {errors.title}
                    </p>
                )}
            </div>

  
            <div>
                <textarea
                    placeholder="Enter description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                {errors.description && (
                    <p className="error-message">
                        {errors.description}
                    </p>
                )}
            </div>


            <div>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                {errors.dueDate && (
                    <p className="error-message">
                        {errors.dueDate}
                    </p>
                )}
            </div>

            <button type="submit" disabled={loading}>
                {loading ? "Adding..." : "Add Task"}
            </button>

        </form>
    );
}

export default TaskForm;
