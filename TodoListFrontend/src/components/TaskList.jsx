
import TaskItem from "./TaskItem";

function TaskList({
    tasks,
    onUpdate,
    onDelete,
    onStatusChange
}) {
    if (tasks.length === 0) {
        return <p className="empty-message">No tasks found.</p>;
    }

    return (
        <div className="task-list">

            {tasks.map((task) => (
                <TaskItem
                    key={task._id}
                    task={task}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                />
            ))}

        </div>
    );
}

export default TaskList;
