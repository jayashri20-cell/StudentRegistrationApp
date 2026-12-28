
import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(true);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('students') || '[]');
      setStudents(Array.isArray(saved) ? saved : []);
    } catch {
      setStudents([]);
    }
  }, []);

  const totalStudents = students.length;
  const activeStudents = students.filter(
    (student) => student.status === 'Active'
  ).length;

  const departmentNames = [
    'Information Technology',
    'Computer Science',
    'Electronics',
    'Mechanical'
  ];

  const departments = new Set(
    students.map((student) => student.department).filter(Boolean)
  ).size;

  return (
    <div className={`dashboard-layout ${menuOpen ? '' : 'sidebar-hidden'}`}>
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">🎓</span>
          <h2>StudentHub</h2>
        </div>

        <nav className="sidebar-menu">
          <NavLink to="/" className="sidebar-link">
            <span>⌂</span> Dashboard
          </NavLink>
          <NavLink to="/register" className="sidebar-link">
            <span>＋</span> Register Student
          </NavLink>
          <NavLink to="/students" className="sidebar-link">
            <span>♟</span> Students
          </NavLink>
          <NavLink to="/about" className="sidebar-link">
            <span>ⓘ</span> About
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-illustration">🎓</div>
          <p>Student Management<br />System</p>
          <small>Version 1.0</small>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-title">
            <button
              className="menu-icon"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
            <div>
              <h1>Dashboard</h1>
              <p>Student Management System Overview</p>
            </div>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">👤</div>
            <div>
              <strong>Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span>STUDENT MANAGEMENT PORTAL</span>
            <h2>Welcome to StudentHub!</h2>
            <p>
              Manage student records, registrations and academic information.
            </p>
            <Link to="/register" className="welcome-button">
              + Add New Student
            </Link>
          </div>
          <div className="welcome-image">🎓</div>
        </section>

        <section className="dashboard-stats">
          <div className="stat-card purple-card">
            <div className="stat-icon">👥</div>
            <div>
              <h3>Total Students</h3>
              <h2>{totalStudents}</h2>
              <p>All registered students</p>
            </div>
          </div>

          <div className="stat-card green-card">
            <div className="stat-icon">✓</div>
            <div>
              <h3>Active Students</h3>
              <h2>{activeStudents}</h2>
              <p>Currently enrolled</p>
            </div>
          </div>

          <div className="stat-card orange-card">
            <div className="stat-icon">📝</div>
            <div>
              <h3>New Registrations</h3>
              <h2>{totalStudents}</h2>
              <p>Total registrations</p>
            </div>
          </div>

          <div className="stat-card blue-card">
            <div className="stat-icon">🏫</div>
            <div>
              <h3>Departments</h3>
              <h2>{departments}</h2>
              <p>Departments with students</p>
            </div>
          </div>
        </section>

        <section className="dashboard-bottom">
          <div className="recent-panel">
            <div className="panel-heading">
              <h3>📊 Department Overview</h3>
              <span>Student Distribution</span>
            </div>

            <div className="overview-content">
              <div className="overview-number">
                <h2>{totalStudents}</h2>
                <p>Total Enrollments</p>
              </div>

              <div className="overview-bars">
                {departmentNames.map((department) => {
                  const count = students.filter(
                    (student) => student.department === department
                  ).length;

                  const percentage = totalStudents
                    ? (count / totalStudents) * 100
                    : 0;

                  return (
                    <div key={department}>
                      <span>{department} ({count})</span>
                      <div className="progress">
                        <span style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="quick-panel">
            <h3>⚡ Quick Actions</h3>
            <Link to="/register" className="quick-button">
              + Register New Student
            </Link>
            <Link to="/students" className="quick-button secondary-button">
              👥 Manage Students
            </Link>
            <Link to="/about" className="quick-button secondary-button">
              ℹ View Project Details
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
