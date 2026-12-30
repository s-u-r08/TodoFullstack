
const { body, param, query } = require("express-validator");

const createTaskValidation = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({ min: 3, max: 100 })
        .withMessage("Title must contain 3 to 100 characters"),

    body("description")
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters"),

    body("status")
        .optional()
        .isIn(["pending", "in-progress", "completed"])
        .withMessage("Invalid task status"),

    body("dueDate")
        .optional({ values: "null" })
        .isISO8601()
        .withMessage("Due date must be a valid ISO date")
];

const updateTaskValidation = [
    param("id")
        .isMongoId()
        .withMessage("Invalid task ID"),

    body()
        .isObject()
        .withMessage("Request body must be an object"),

    body("title")
        .optional()
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage("Title must contain 3 to 100 characters"),

    body("description")
        .optional()
        .isString()
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters"),

    body("status")
        .optional()
        .isIn(["pending", "in-progress", "completed"])
        .withMessage("Invalid task status"),

    body("dueDate")
        .optional({ values: "null" })
        .isISO8601()
        .withMessage("Due date must be a valid ISO date")
];

const idValidation = [
    param("id")
        .isMongoId()
        .withMessage("Invalid task ID")
];

const listValidation = [
    query("status")
        .optional()
        .isIn(["pending", "in-progress", "completed"])
        .withMessage("Invalid status"),

    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be at least 1"),

    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("Limit must be between 1 and 100")
];

module.exports = {
    createTaskValidation,
    updateTaskValidation,
    idValidation,
    listValidation
};
