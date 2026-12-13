
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Task title is required"],
            trim: true,
            minlength: [3, "Title must contain at least 3 characters"]
        },

        description: {
            type: String,
            trim: true
        },

        status: {
            type: String,
            enum: {
                values: ["Pending", "In Progress", "Completed"],
                message: "Invalid task status"
            },
            default: "Pending"
        },

        priority: {
            type: String,
            enum: {
                values: ["Low", "Medium", "High"],
                message: "Invalid task priority"
            },
            default: "Medium"
        },

        dueDate: {
            type: Date
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Task", taskSchema);
