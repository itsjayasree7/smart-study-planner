
const StudySession = require("../models/StudySession");

// Create a study session
const createSession = async (req, res) => {
    try {
        const { subject, topic, date, duration } = req.body;

        if (!subject || !topic || !date || !duration) {
            return res.status(400).json({
                message: "Please fill in all fields"
            });
        }

        const session = await StudySession.create({
            user: req.user.id,
            subject,
            topic,
            date,
            duration
        });

        res.status(201).json({
            message: "Study session created successfully",
            session
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating study session"
        });
    }
};

// Get all sessions for logged-in user
const getSessions = async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user.id
        }).sort({ date: 1 });

        res.status(200).json(sessions);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching study sessions"
        });
    }
};

// Update a study session
const updateSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session updated",
            session
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating study session"
        });
    }
};

// Delete a study session
const deleteSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting study session"
        });
    }
};

module.exports = {
    createSession,
    getSessions,
    updateSession,
    deleteSession
};
