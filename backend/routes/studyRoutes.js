
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    createSession,
    getSessions,
    updateSession,
    deleteSession
} = require("../controllers/studyController");

// Create a study session
router.post("/", protect, createSession);

// Get all study sessions
router.get("/", protect, getSessions);

// Update a study session
router.put("/:id", protect, updateSession);

// Delete a study session
router.delete("/:id", protect, deleteSession);

module.exports = router;
