
function TaskItem({
    task,
    onUpdate,
    onDelete,
    onStatusChange
}) {
    const handleStatusChange = (e) => {
        onStatusChange(task._id, e.target.value);
    };

    const handleEdit = () => {
        const newTitle = window.prompt(
            "Enter new task title:",
            task.title
        );

        if (newTitle === null) return;

        const title = newTitle.trim();

        if (title.length < 3 || title.length > 100) {
            alert("Title must contain 3 to 100 characters");
            return;
        }

        onUpdate(task._id, { title });
    };

    return (
        <div className="task-card">

            <div>
                <h3>{task.title}</h3>

                <p>{task.description}</p>

                <small>
                    Status: {task.status}
                </small>
            </div>

            <select
                value={task.status}
                onChange={handleStatusChange}
            >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
            </select>

            <button onClick={handleEdit}>
                Edit
            </button>

            <button onClick={() => onDelete(task._id)}>
                Delete
            </button>

        </div>
    );
}

export default TaskItem;
