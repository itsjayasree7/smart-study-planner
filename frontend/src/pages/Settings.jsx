
import { useEffect, useState } from "react";
import API from "../services/api";
import "./Settings.css";

function Settings() {
    const [preferences, setPreferences] = useState({
        theme: "light",
        dailyGoalHours: 4,
        sessionDuration: 45,
        reminderTime: "18:00",
        notificationsEnabled: true,
        visibleStats: [
            "studySessions",
            "studyHours",
            "completedTasks",
            "weeklyGoal"
        ]
    });

    const [subjects, setSubjects] = useState([]);
    const [newSubject, setNewSubject] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editingName, setEditingName] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const response = await API.get("/preferences");

            setPreferences(response.data.preferences);
            setSubjects(response.data.subjects || []);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load settings.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (name, value) => {
        setPreferences(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const savePreferences = async () => {
        setSaving(true);
        setMessage("");
        setError("");

        try {
            const response = await API.put("/preferences", preferences);
            setPreferences(response.data.preferences);
            setMessage("Your preferences have been saved successfully!");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to save preferences.");
        } finally {
            setSaving(false);
        }
    };

    const addSubject = async () => {
        if (!newSubject.trim()) return;

        try {
            const response = await API.post("/preferences/subjects", {
                name: newSubject.trim()
            });

            setSubjects(response.data.subjects);
            setNewSubject("");
            setMessage("Subject added successfully!");
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to add subject.");
        }
    };

    const updateSubject = async (id) => {
        try {
            const response = await API.put(`/preferences/subjects/${id}`, {
                name: editingName
            });

            setSubjects(response.data.subjects);
            setEditingId(null);
            setMessage("Subject updated successfully!");
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update subject.");
        }
    };

    const deleteSubject = async (id) => {
        if (!window.confirm("Are you sure you want to delete this subject?")) return;

        try {
            const response = await API.delete(`/preferences/subjects/${id}`);

            setSubjects(response.data.subjects);
            setMessage("Subject deleted successfully!");
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete subject.");
        }
    };

    const toggleStat = (stat) => {
        setPreferences(prev => ({
            ...prev,
            visibleStats: prev.visibleStats.includes(stat)
                ? prev.visibleStats.filter(item => item !== stat)
                : [...prev.visibleStats, stat]
        }));
    };

    if (loading) {
        return <div className="settings-page">Loading your settings...</div>;
    }

    return (
        <div className="settings-page">
            <div className="settings-heading">
                <h2>Personalize Your Experience</h2>
                <p>Make StudyFlow work the way you prefer.</p>
            </div>

            {message && <div className="settings-success">{message}</div>}
            {error && <div className="settings-error">{error}</div>}

            <section className="settings-card">
                <h3>🎨 Appearance</h3>
                <p>Choose your preferred application theme.</p>

                <div className="theme-options">
                    {["light", "dark", "purple"].map(theme => (
                        <button
                            key={theme}
                            className={`theme-option ${preferences.theme === theme ? "selected" : ""}`}
                            onClick={() => handleChange("theme", theme)}
                        >
                            {theme.charAt(0).toUpperCase() + theme.slice(1)}
                        </button>
                    ))}
                </div>
            </section>

            <section className="settings-card">
                <h3>🎯 Daily Study Goal</h3>
                <p>How many hours do you want to study every day?</p>

                <select
                    value={preferences.dailyGoalHours}
                    onChange={e => handleChange("dailyGoalHours", Number(e.target.value))}
                >
                    {[2, 4, 6, 8, 10, 12].map(hour => (
                        <option key={hour} value={hour}>{hour} hours</option>
                    ))}
                </select>
            </section>

            <section className="settings-card">
                <h3>⏱️ Study Session Duration</h3>
                <p>Choose how long each study session should last.</p>

                <div className="theme-options">
                    {[25, 45, 60].map(duration => (
                        <button
                            key={duration}
                            className={`theme-option ${preferences.sessionDuration === duration ? "selected" : ""}`}
                            onClick={() => handleChange("sessionDuration", duration)}
                        >
                            {duration} Minutes
                        </button>
                    ))}
                </div>
            </section>

            <section className="settings-card">
                <h3>⏰ Study Reminder</h3>
                <p>Choose your preferred reminder time.</p>

                <input
                    type="time"
                    value={preferences.reminderTime}
                    onChange={e => handleChange("reminderTime", e.target.value)}
                />
            </section>

            <section className="settings-card">
                <h3>🔔 Notifications</h3>
                <p>Receive study reminders.</p>

                <label className="switch-row">
                    <span>Enable notifications</span>
                    <input
                        type="checkbox"
                        checked={preferences.notificationsEnabled}
                        onChange={e => handleChange("notificationsEnabled", e.target.checked)}
                    />
                </label>
            </section>

            <section className="settings-card">
                <h3>📊 Dashboard Preferences</h3>
                <p>Choose which statistics you want to see.</p>

                {[
                    ["studySessions", "Total Study Sessions"],
                    ["studyHours", "Study Hours"],
                    ["completedTasks", "Completed Tasks"],
                    ["weeklyGoal", "Weekly Goal"]
                ].map(([key, label]) => (
                    <label className="switch-row" key={key}>
                        <span>{label}</span>
                        <input
                            type="checkbox"
                            checked={preferences.visibleStats.includes(key)}
                            onChange={() => toggleStat(key)}
                        />
                    </label>
                ))}
            </section>

            <section className="settings-card">
                <h3>📚 Manage Your Subjects</h3>
                <p>Add your own subjects and manage your learning list.</p>

                <div className="subject-add">
                    <input
                        type="text"
                        placeholder="Enter subject name"
                        value={newSubject}
                        onChange={e => setNewSubject(e.target.value)}
                    />
                    <button onClick={addSubject}>Add Subject</button>
                </div>

                {subjects.length === 0 && <p>No subjects added yet.</p>}

                {subjects.map(subject => (
                    <div className="subject-row" key={subject._id}>
                        {editingId === subject._id ? (
                            <>
                                <input
                                    value={editingName}
                                    onChange={e => setEditingName(e.target.value)}
                                />
                                <button onClick={() => updateSubject(subject._id)}>Save</button>
                                <button onClick={() => setEditingId(null)}>Cancel</button>
                            </>
                        ) : (
                            <>
                                <span>{subject.name}</span>
                                <div>
                                    <button onClick={() => {
                                        setEditingId(subject._id);
                                        setEditingName(subject.name);
                                    }}>Edit</button>
                                    <button className="delete-btn" onClick={() => deleteSubject(subject._id)}>Delete</button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </section>

            <button
                className="save-settings"
                onClick={savePreferences}
                disabled={saving}
            >
                {saving ? "Saving..." : "Save My Preferences"}
            </button>
        </div>
    );
}

export default Settings;
