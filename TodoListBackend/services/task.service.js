
const Task = require("../models/task.model");

const createTask = async (data) => {
    return await Task.create(data);
};

const getAllTasks = async (filters) => {
    const {
        status,
        search,
        page = 1,
        limit = 10
    } = filters;

    const query = {};

    if (status) {
        query.status = status;
    }

    if (search) {
        query.$text = { $search: search };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [tasks, totalTasks] = await Promise.all([
        Task.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit))
            .lean(),

        Task.countDocuments(query)
    ]);

    return {
        tasks,
        totalTasks,
        currentPage: Number(page),
        totalPages: Math.ceil(totalTasks / Number(limit))
    };
};

const getTaskById = async (id) => {
    return await Task.findById(id);
};

const updateTask = async (id, data) => {
    return await Task.findByIdAndUpdate(
        id,
        { $set: data },
        {
            new: true,
            runValidators: true
        }
    );
};

const updateTaskStatus = async (id, status) => {
    return await Task.findByIdAndUpdate(
        id,
        { $set: { status } },
        {
            new: true,
            runValidators: true
        }
    );
};

const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask
};
