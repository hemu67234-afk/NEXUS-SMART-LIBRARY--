import {
  BookOpen,
  Users,
  BookMarked,
  ArrowLeftRight,
  TrendingUp,
  Clock
} from "lucide-react";

import { getNexusStatistics } from "../data/nexusBooks";

function Dashboard() {
  const stats = getNexusStatistics();

  const statistics = [
    {
      title: "Total Books",
      value: stats.totalCopies,
      description: "Copies in collection",
      icon: BookOpen,
      color: "purple"
    },
    {
      title: "Total Members",
      value: 0,
      description: "Registered members",
      icon: Users,
      color: "blue"
    },
    {
      title: "Available Books",
      value: stats.availableCopies,
      description: "Ready for circulation",
      icon: BookMarked,
      color: "green"
    },
    {
      title: "Books Issued",
      value: stats.issuedCopies,
      description: "Currently borrowed",
      icon: ArrowLeftRight,
      color: "orange"
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>
            Monitor your library collection and activities.
          </p>
        </div>

        <div className="dashboard-date">
          <Clock size={17} />
          Library Overview
        </div>
      </div>

      <div className="statistics-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <div className="stat-information">
                <p>{item.title}</p>

                <h2>
                  {item.value.toLocaleString("en-IN")}
                </h2>

                <span>
                  <TrendingUp size={14} />
                  {item.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-welcome">
        <h2>Welcome to NEXUS Smart Library</h2>

        <p>
          Your library management workspace is ready.
          Explore books, manage members and monitor circulation.
        </p>

        <p>
          Currently managing {stats.totalTitles} different book titles
          across {stats.categoryCount} library categories.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;