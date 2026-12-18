
const User = require("../models/User");

// Get preferences and subjects
const getPreferences = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            preferences: user.preferences,
            subjects: user.subjects
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update preferences
const updatePreferences = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const {
            theme,
            dailyGoalHours,
            sessionDuration,
            reminderTime,
            notificationsEnabled,
            visibleStats
        } = req.body;

        if (theme !== undefined) user.preferences.theme = theme;
        if (dailyGoalHours !== undefined) user.preferences.dailyGoalHours = dailyGoalHours;
        if (sessionDuration !== undefined) user.preferences.sessionDuration = sessionDuration;
        if (reminderTime !== undefined) user.preferences.reminderTime = reminderTime;
        if (notificationsEnabled !== undefined) user.preferences.notificationsEnabled = notificationsEnabled;
        if (visibleStats !== undefined) user.preferences.visibleStats = visibleStats;

        await user.save();

        res.status(200).json({
            message: "Preferences saved successfully",
            preferences: user.preferences
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Add subject
const addSubject = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({ message: "Subject name is required" });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const exists = user.subjects.some(
            subject => subject.name.toLowerCase() === name.trim().toLowerCase()
        );

        if (exists) {
            return res.status(400).json({ message: "Subject already exists" });
        }

        user.subjects.push({ name: name.trim() });
        await user.save();

        res.status(201).json({
            message: "Subject added successfully",
            subjects: user.subjects
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Edit subject
const updateSubject = async (req, res) => {
    try {
        const { name } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const subject = user.subjects.id(req.params.subjectId);

        if (!subject) {
            return res.status(404).json({ message: "Subject not found" });
        }

        if (!name || !name.trim()) {
            return res.status(400).json({ message: "Subject name is required" });
        }

        subject.name = name.trim();
        await user.save();

        res.status(200).json({
            message: "Subject updated successfully",
            subjects: user.subjects
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete subject
const deleteSubject = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const subject = user.subjects.id(req.params.subjectId);

        if (!subject) {
            return res.status(404).json({ message: "Subject not found" });
        }

        subject.deleteOne();
        await user.save();

        res.status(200).json({
            message: "Subject deleted successfully",
            subjects: user.subjects
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getPreferences,
    updatePreferences,
    addSubject,
    updateSubject,
    deleteSubject
};
