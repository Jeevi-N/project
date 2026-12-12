
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">

      <section className="hero">
        <div>
          <span className="welcome-tag">WELCOME TO CAMPUS CONNECT</span>
          <h1>Your Campus, Your Community!</h1>
          <p>
            Stay connected with campus events, announcements
            and student support services.
          </p>
          <Link to="/events" className="hero-btn">
            Explore Events →
          </Link>
        </div>
        <div className="hero-icon">🎓</div>
      </section>

      <div className="section-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Everything happening around your campus.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <span>📅</span>
          <h3>Upcoming Events</h3>
          <h2>08</h2>
          <p>Events on campus</p>
        </div>

        <div className="stat-card purple">
          <span>📢</span>
          <h3>Latest Notices</h3>
          <h2>12</h2>
          <p>Important announcements</p>
        </div>

        <div className="stat-card green">
          <span>🎯</span>
          <h3>Student Activities</h3>
          <h2>06</h2>
          <p>Activities available</p>
        </div>

        <div className="stat-card orange">
          <span>💬</span>
          <h3>Student Support</h3>
          <h2>24/7</h2>
          <p>Support access</p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Quick Access</h2>
          <p>Explore your student services.</p>
        </div>
      </div>

      <div className="quick-grid">
        <Link to="/events" className="quick-card">
          <span>🎉</span>
          <h3>Campus Events</h3>
          <p>Discover college activities and events.</p>
          <b>Explore →</b>
        </Link>

        <Link to="/notices" className="quick-card">
          <span>📢</span>
          <h3>Notice Board</h3>
          <p>View latest announcements and updates.</p>
          <b>View Notices →</b>
        </Link>

        <Link to="/profile" className="quick-card">
          <span>👤</span>
          <h3>My Profile</h3>
          <p>View and manage your student profile.</p>
          <b>My Profile →</b>
        </Link>

        <Link to="/support" className="quick-card">
          <span>🤝</span>
          <h3>Student Support</h3>
          <p>Get assistance with student queries.</p>
          <b>Get Support →</b>
        </Link>
      </div>

      <div className="bottom-grid">
        <div className="info-panel">
          <h2>Upcoming Events</h2>
          <div className="event-item">
            <span className="event-date">15<br/>DEC</span>
            <div>
              <h4>Technical Symposium</h4>
              <p>Technical and coding activities</p>
            </div>
          </div>

          <div className="event-item">
            <span className="event-date">18<br/>DEC</span>
            <div>
              <h4>Cultural Fest</h4>
              <p>Music, dance and performances</p>
            </div>
          </div>

          <Link to="/events" className="view-link">
            View All Events →
          </Link>
        </div>

        <div className="info-panel">
          <h2>Latest Notices</h2>
          <div className="notice-item">
            <span>📌</span>
            <div>
              <h4>Examination Updates</h4>
              <p>Check the latest examination announcements.</p>
            </div>
          </div>

          <div className="notice-item">
            <span>📌</span>
            <div>
              <h4>College Announcements</h4>
              <p>Stay updated with campus information.</p>
            </div>
          </div>

          <Link to="/notices" className="view-link">
            View All Notices →
          </Link>
        </div>
      </div>

      <footer className="dashboard-footer">
        <h3>Campus Connect</h3>
        <p>Connecting Students • Supporting Growth • Building Community</p>
        <small>© 2026 Campus Connect. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Dashboard;
