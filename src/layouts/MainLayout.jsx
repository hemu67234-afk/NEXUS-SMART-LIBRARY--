import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import Dashboard from "../pages/Dashboard";
import Books from "../pages/Books";
import Members from "../pages/Members";
import Circulation from "../pages/Circulation";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";

function MainLayout() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pages = {
    Dashboard: <Dashboard />,
    Books: <Books />,
    Members: <Members />,
    Circulation: <Circulation />,
    Reports: <Reports />,
    Settings: <Settings />
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <div className="main-content">
        <Navbar
          activePage={activePage}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="page-content">
          {pages[activePage]}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;