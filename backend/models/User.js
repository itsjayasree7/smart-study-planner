
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6
        },

        preferences: {
            theme: {
                type: String,
                enum: ["light", "dark", "purple"],
                default: "light"
            },

            dailyGoalHours: {
                type: Number,
                default: 4,
                min: 1,
                max: 24
            },

            sessionDuration: {
                type: Number,
                enum: [25, 45, 60],
                default: 45
            },

            reminderTime: {
                type: String,
                default: "18:00"
            },

            notificationsEnabled: {
                type: Boolean,
                default: true
            },

            visibleStats: {
                type: [String],
                enum: [
                    "studySessions",
                    "studyHours",
                    "completedTasks",
                    "weeklyGoal"
                ],
                default: [
                    "studySessions",
                    "studyHours",
                    "completedTasks",
                    "weeklyGoal"
                ]
            }
        },

        subjects: [
            {
                name: {
                    type: String,
                    required: true,
                    trim: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);