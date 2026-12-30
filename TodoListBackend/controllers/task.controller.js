
const taskService = require("../services/task.service");
const asyncHandler = require("../utils/asyncHandler");


const createTask = asyncHandler(async (req, res) => {
    const task = await taskService.createTask(req.body);

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: task
    });
});


const getAllTasks = asyncHandler(async (req, res) => {
    const result = await taskService.getAllTasks({
        status: req.query.status,
        search: req.query.search,
        page: req.query.page,
        limit: req.query.limit
    });

    res.status(200).json({
        success: true,
        message: "Tasks fetched successfully",
        ...result
    });
});


const getTaskById = asyncHandler(async (req, res) => {
    const task = await taskService.getTaskById(req.params.id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        data: task
    });
});


const updateTask = asyncHandler(async (req, res) => {
    const task = await taskService.updateTask(
        req.params.id,
        req.body
    );

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        data: task
    });
});


const updateTaskStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;

    const task = await taskService.updateTaskStatus(
        req.params.id,
        status
    );

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Task status updated successfully",
        data: task
    });
});

const deleteTask = asyncHandler(async (req, res) => {
    const task = await taskService.deleteTask(req.params.id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        data: task
    });
});

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask
};
