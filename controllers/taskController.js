
const Task = require("../models/taskModel");

// 1. CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

// 2. GET ALL TASKS + FILTER + SEARCH + SORT
const getTasks = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        if (req.query.search) {
            filter.title = {
                $regex: req.query.search,
                $options: "i"
            };
        }

        const sort = {};

        if (req.query.sort === "newest") {
            sort.createdAt = -1;
        } else if (req.query.sort === "oldest") {
            sort.createdAt = 1;
        }

        const tasks = await Task.find(filter).sort(sort);

        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

// 3. GET SINGLE TASK
const getTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

// 4. UPDATE TASK (PUT)
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

// 5. PARTIAL UPDATE (PATCH)
const patchTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task partially updated successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

// 6. DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

// EXPORT FUNCTIONS
module.exports = {
    createTask,
    getTasks,
    getTask,
    updateTask,
    patchTask,
    deleteTask
};
