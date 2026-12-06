import { useMemo } from "react";
import {
  BarChart3,
  TrendingUp,
  BookOpen,
  Users,
  Download,
  CalendarDays
} from "lucide-react";

import {
  getNexusStatistics,
  getAllNexusBooks,
  nexusCategories
} from "../data/nexusBooks";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Reports() {
  const stats = getNexusStatistics();
  const books = getAllNexusBooks();

  const circulationRecords = useMemo(() => {
    try {
      return JSON.parse(
        localStorage.getItem("nexus_circulation")
      ) || [];
    } catch {
      return [];
    }
  }, []);

  const members = useMemo(() => {
    try {
      return JSON.parse(
        localStorage.getItem("nexus_members")
      ) || [];
    } catch {
      return [];
    }
  }, []);

  const activeIssues = circulationRecords.filter(
    (record) => record.status === "Issued"
  );

  const returnedBooks = circulationRecords.filter(
    (record) => record.status === "Returned"
  );

  const categoryData = nexusCategories.map((category) => ({
    category: category.name,
    books: books.filter(
      (book) => book.category === category.name
    ).length
  }));

  const reportData = [
    {
      title: "Total Book Titles",
      value: stats.totalTitles,
      icon: BookOpen
    },
    {
      title: "Total Book Copies",
      value: stats.totalCopies,
      icon: BarChart3
    },
    {
      title: "Registered Members",
      value: members.length,
      icon: Users
    },
    {
      title: "Active Issues",
      value: activeIssues.length,
      icon: TrendingUp
    }
  ];

  const exportReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      statistics: stats,
      members,
      circulationRecords,
      categoryData
    };

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nexus-library-report.json";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">

      <div className="page-heading">
        <div>
          <h1>Reports & Analytics</h1>
          <p>
            Monitor library performance and activity.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={exportReport}
        >
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="reports-summary">

        {reportData.map((item) => {
          const Icon = item.icon;

          return (
            <div className="report-card" key={item.title}>
              <Icon size={23} />

              <p>{item.title}</p>

              <h2>
                {item.value.toLocaleString("en-IN")}
              </h2>
            </div>
          );
        })}

      </div>

      <div className="reports-panel">

        <div className="reports-panel-heading">
          <div>
            <h2>Books by Category</h2>

            <p>
              Distribution of book titles across categories.
            </p>
          </div>

          <CalendarDays size={21} />
        </div>

        <div className="reports-chart">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={categoryData}
              margin={{
                top: 20,
                right: 15,
                left: 0,
                bottom: 45
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#263247"
              />

              <XAxis
                dataKey="category"
                stroke="#94a3b8"
                angle={-20}
                textAnchor="end"
                interval={0}
                tick={{ fontSize: 10 }}
              />

              <YAxis
                stroke="#94a3b8"
                allowDecimals={false}
              />

              <Tooltip
                contentStyle={{
                  background: "#101729",
                  border: "1px solid #30415c",
                  borderRadius: "8px",
                  color: "#fff"
                }}
              />

              <Bar
                dataKey="books"
                fill="#8b5cf6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      <div className="reports-panel">
        <h2>Circulation Summary</h2>

        <div className="circulation-summary">

          <div className="circulation-card">
            <BookOpen size={22} />

            <div>
              <p>Active Issues</p>
              <h2>{activeIssues.length}</h2>
            </div>
          </div>

          <div className="circulation-card">
            <TrendingUp size={22} />

            <div>
              <p>Returned Books</p>
              <h2>{returnedBooks.length}</h2>
            </div>
          </div>

          <div className="circulation-card">
            <Users size={22} />

            <div>
              <p>Members</p>
              <h2>{members.length}</h2>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Reports;