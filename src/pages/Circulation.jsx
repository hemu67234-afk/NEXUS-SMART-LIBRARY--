import { useEffect, useState } from "react";

import {
  ArrowLeftRight,
  Search,
  BookOpen,
  CalendarDays,
  Clock,
  Plus,
  CheckCircle,
  RotateCcw
} from "lucide-react";

import { getAllNexusBooks } from "../data/nexusBooks";

const STORAGE_KEY = "nexus_circulation";

function Circulation() {
  const [records, setRecords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    memberName: "",
    bookId: "",
    dueDate: ""
  });

  const books = getAllNexusBooks();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleIssueBook = (event) => {
    event.preventDefault();

    const selectedBook = books.find(
      (book) => book.id === formData.bookId
    );

    if (!selectedBook) {
      alert("Please select a valid book.");
      return;
    }

    if (selectedBook.availableCopies <= 0) {
      alert("This book is currently unavailable.");
      return;
    }

    const newRecord = {
      id: `CIR-${Date.now()}`,
      memberName: formData.memberName,
      bookId: selectedBook.id,
      bookTitle: selectedBook.title,
      issueDate: new Date().toISOString(),
      dueDate: formData.dueDate,
      status: "Issued"
    };

    setRecords((previous) => [newRecord, ...previous]);

    setFormData({
      memberName: "",
      bookId: "",
      dueDate: ""
    });

    setShowForm(false);
  };

  const handleReturnBook = (recordId) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === recordId
          ? { ...record, status: "Returned" }
          : record
      )
    );
  };

  const activeRecords = records.filter(
    (record) => record.status === "Issued"
  );

  const returnedRecords = records.filter(
    (record) => record.status === "Returned"
  );

  const filteredRecords = records.filter((record) =>
    [
      record.memberName,
      record.bookTitle,
      record.status
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim())
  );

  return (
    <div className="circulation-page">
      <div className="page-heading">
        <div>
          <h1>Book Circulation</h1>
          <p>Manage book issues and returns.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Issue a Book
        </button>
      </div>

      <div className="circulation-summary">
        <div className="circulation-card">
          <BookOpen size={22} />
          <div>
            <p>Books Issued</p>
            <h2>{activeRecords.length}</h2>
          </div>
        </div>

        <div className="circulation-card">
          <Clock size={22} />
          <div>
            <p>Pending Returns</p>
            <h2>{activeRecords.length}</h2>
          </div>
        </div>

        <div className="circulation-card">
          <CalendarDays size={22} />
          <div>
            <p>Books Returned</p>
            <h2>{returnedRecords.length}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="member-form-container">
          <h2>Issue a Book</h2>

          <form onSubmit={handleIssueBook}>
            <label>
              Member Name
              <input
                type="text"
                name="memberName"
                placeholder="Enter member name"
                value={formData.memberName}
                onChange={handleInputChange}
                required
              />
            </label>

            <label>
              Select Book
              <select
                name="bookId"
                value={formData.bookId}
                onChange={handleInputChange}
                required
              >
                <option value="">Choose a book</option>

                {books.map((book) => (
                  <option
                    key={book.id}
                    value={book.id}
                    disabled={book.availableCopies <= 0}
                  >
                    {book.title} — {book.availableCopies} available
                  </option>
                ))}
              </select>
            </label>

            <label>
              Return Due Date
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleInputChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </label>

            <div className="member-form-actions">
              <button
                type="button"
                className="filter-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="primary-button">
                <Plus size={17} />
                Confirm Issue
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="circulation-toolbar">
        <div className="books-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search member or book..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </div>

      <div className="members-list">
        <div className="members-list-heading">
          <h2>Circulation Records</h2>
          <span>{filteredRecords.length} records</span>
        </div>

        {filteredRecords.length > 0 ? (
          filteredRecords.map((record) => (
            <div className="member-card" key={record.id}>
              <div className="member-avatar">
                <ArrowLeftRight size={22} />
              </div>

              <div className="member-information">
                <h3>{record.bookTitle}</h3>
                <p>Member: {record.memberName}</p>
                <p>
                  Due: {record.dueDate || "Not specified"}
                </p>
                <span
                  className={
                    record.status === "Issued"
                      ? "availability-status unavailable"
                      : "availability-status available"
                  }
                >
                  {record.status}
                </span>
              </div>

              {record.status === "Issued" && (
                <button
                  className="filter-button"
                  onClick={() => handleReturnBook(record.id)}
                >
                  <RotateCcw size={16} />
                  Return
                </button>
              )}

              {record.status === "Returned" && (
                <CheckCircle color="#4ade80" size={22} />
              )}
            </div>
          ))
        ) : (
          <div className="circulation-empty-state">
            <div className="empty-icon">
              <ArrowLeftRight size={35} />
            </div>

            <h2>No circulation records found</h2>

            <p>
              Issue a book to create your first circulation record.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Circulation;