import {
  Search,
  Bell,
  Menu,
  ChevronDown
} from "lucide-react";

function Navbar({ activePage, onMenuClick }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="menu-toggle"
          onClick={onMenuClick}
        >
          <Menu size={22} />
        </button>

        <div>
          <h2>{activePage}</h2>
          <p>Welcome to NEXUS Smart Library</p>
        </div>
      </div>

      <div className="navbar-right">
        <button className="navbar-icon">
          <Search size={19} />
        </button>

        <button className="navbar-icon notification-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile-section">
          <div className="profile-avatar">A</div>

          <div className="profile-details">
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;