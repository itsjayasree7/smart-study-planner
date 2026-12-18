
const express = require("express");
const router = express.Router();

const {
    getPreferences,
    updatePreferences,
    addSubject,
    updateSubject,
    deleteSubject
} = require("../controllers/preferenceController");

const { protect } = require("../middleware/authMiddleware");

// Preferences
router.get("/", protect, getPreferences);
router.put("/", protect, updatePreferences);

// Subjects
router.post("/subjects", protect, addSubject);
router.put("/subjects/:subjectId", protect, updateSubject);
router.delete("/subjects/:subjectId", protect, deleteSubject);

module.exports = router;
