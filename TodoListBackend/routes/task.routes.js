
const express = require("express");

const router = express.Router();

const taskController = require("../controllers/task.controller");

const validateRequest = require("../middlewares/validate.middleware");

const {
    createTaskValidation,
    updateTaskValidation,
    idValidation,
    listValidation
} = require("../middlewares/task.validation");


router.post(
    "/",
    createTaskValidation,
    validateRequest,
    taskController.createTask
);


router.get(
    "/",
    listValidation,
    validateRequest,
    taskController.getAllTasks
);


router.get(
    "/:id",
    idValidation,
    validateRequest,
    taskController.getTaskById
);


router.put(
    "/:id",
    updateTaskValidation,
    validateRequest,
    taskController.updateTask
);


router.patch(
    "/:id/status",
    [
        ...idValidation,
        require("express-validator").body("status")
            .isIn(["pending", "in-progress", "completed"])
            .withMessage("Invalid task status")
    ],
    validateRequest,
    taskController.updateTaskStatus
);


router.delete(
    "/:id",
    idValidation,
    validateRequest,
    taskController.deleteTask
);

module.exports = router;
