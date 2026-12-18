
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  ChartNoAxesCombined,
  Settings as SettingsIcon,
  Clock,
  CheckCircle2,
  Target,
  LogOut,
  User
} from "lucide-react";

import Settings from "./pages/Settings";
import "./App.css";

function App() {
  const [active, setActive] = useState("Dashboard");
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const userName = user?.name || "Student";
  const initial = userName.charAt(0).toUpperCase();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Study Planner", icon: CalendarDays },
    { name: "My Subjects", icon: BookOpen },
    { name: "Progress", icon: ChartNoAxesCombined },
    { name: "Settings", icon: SettingsIcon }
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">StudyFlow<span>.</span></h2>
        <p className="menu-title">MENU</p>

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${active === item.name ? "active" : ""}`}
              onClick={() => setActive(item.name)}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">{initial}</div>
            <div>
              <strong>{userName}</strong>
              <p>Learning journey</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="date">SMART STUDY PLANNER</p>
            <h1>{active}</h1>
          </div>

          <div className="profile-menu">
            <button
              className="top-avatar"
              onClick={() => setProfileOpen(!profileOpen)}
              title="Open profile"
            >
              {initial}
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                <h3>{userName}</h3>
                <p>{user?.email || "No email available"}</p>
                <hr />

                <button
                  onClick={() => {
                    setActive("Settings");
                    setProfileOpen(false);
                  }}
                >
                  <User size={16} /> My Profile
                </button>

                <button onClick={logout}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {active === "Dashboard" && (
          <>
            <section className="welcome">
              <div>
                <p>YOUR LEARNING JOURNEY</p>
                <h2>Welcome, {userName}! 👋</h2>
                <span>
                  Small steps every day lead to big achievements.
                </span>
              </div>
              <BookOpen size={65} />
            </section>

            <section className="stats">
              <div className="stat-card">
                <div className="stat-icon purple"><BookOpen /></div>
                <p>Total Study Sessions</p>
                <h2>12</h2>
                <span>Sessions planned</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue"><Clock /></div>
                <p>Study Hours</p>
                <h2>18.5</h2>
                <span>Hours completed</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon green"><CheckCircle2 /></div>
                <p>Completed Tasks</p>
                <h2>8</h2>
                <span>Tasks completed</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange"><Target /></div>
                <p>Weekly Goal</p>
                <h2>75%</h2>
                <span>Goal progress</span>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="panel-heading">
                  <h3>Today's Study Schedule</h3>
                  <button onClick={() => setActive("Study Planner")}>
                    View all
                  </button>
                </div>

                <div className="study-item">
                  <div className="time">09:00 AM</div>
                  <div>
                    <strong>Deep Learning</strong>
                    <p>Neural Networks</p>
                  </div>
                  <span className="status">Planned</span>
                </div>

                <div className="study-item">
                  <div className="time">11:00 AM</div>
                  <div>
                    <strong>Data Structures</strong>
                    <p>Trees and Graphs</p>
                  </div>
                  <span className="status completed">Completed</span>
                </div>

                <div className="study-item">
                  <div className="time">02:00 PM</div>
                  <div>
                    <strong>Japanese</strong>
                    <p>JLPT N5 Vocabulary</p>
                  </div>
                  <span className="status">Planned</span>
                </div>
              </div>

              <div className="panel">
                <h3>Weekly Study Progress</h3>
                <div className="progress-circle">
                  <div>
                    <h2>75%</h2>
                    <p>Completed</p>
                  </div>
                </div>
                <p className="goal-text">
                  You're making great progress towards your weekly goal!
                </p>
              </div>
            </section>
          </>
        )}

        {active === "Study Planner" && (
          <section className="panel">
            <h2>My Study Schedule</h2>
            <p>09:00 AM - Deep Learning</p>
            <p>11:00 AM - Data Structures</p>
            <p>02:00 PM - Japanese</p>
          </section>
        )}

        {active === "My Subjects" && (
          <section className="panel">
            <h2>My Subjects</h2>
            <p>Deep Learning</p>
            <p>Data Structures</p>
            <p>Database Management</p>
            <p>Japanese</p>
          </section>
        )}

        {active === "Progress" && (
          <section className="panel">
            <h2>My Learning Progress</h2>
            <h1>75%</h1>
            <p>Study sessions: 12</p>
            <p>Study hours: 18.5</p>
            <p>Completed tasks: 8</p>
          </section>
        )}

        {active === "Settings" && <Settings />}
      </main>
    </div>
  );
}

export default App;
