import {
  LayoutDashboard,
  BookOpen,
  Users,
  ArrowLeftRight,
  BarChart3,
  Settings,
  Library,
  X
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Books", icon: BookOpen },
  { name: "Members", icon: Users },
  { name: "Circulation", icon: ArrowLeftRight },
  { name: "Reports", icon: BarChart3 },
  { name: "Settings", icon: Settings }
];

function Sidebar({ activePage, setActivePage, isOpen, closeSidebar }) {
  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Library size={25} />
          </div>

          <div>
            <h2>NEXUS</h2>
            <span>SMART LIBRARY</span>
          </div>

          <button className="sidebar-close" onClick={closeSidebar}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section-label">
          MAIN MENU
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`sidebar-link ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  closeSidebar();
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-icon">
            <Library size={18} />
          </div>
          <div>
            <strong>NEXUS Library</strong>
            <span>Management System</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;