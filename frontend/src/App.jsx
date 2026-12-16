
import { useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  ChartNoAxesCombined,
  Settings,
  Clock,
  CheckCircle2,
  Target,
  Menu
} from "lucide-react";

import "./App.css";

function App() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Study Planner", icon: CalendarDays },
    { name: "My Subjects", icon: BookOpen },
    { name: "Progress", icon: ChartNoAxesCombined },
    { name: "Settings", icon: Settings }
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
            <div className="avatar">J</div>
            <div>
              <strong>Student</strong>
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
          <div className="top-avatar">J</div>
        </header>

        <section className="welcome">
          <div>
            <p>YOUR LEARNING JOURNEY</p>
            <h2>Keep learning, keep growing! 👋</h2>
            <span>Small steps every day lead to big achievements.</span>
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
              <button onClick={() => setActive("Study Planner")}>View all</button>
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
            <p className="goal-text">You're making great progress towards your weekly goal!</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
