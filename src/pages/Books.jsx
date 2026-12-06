import { useMemo, useState } from "react";

import {
  Search,
  SlidersHorizontal,
  BookOpen,
  BookMarked
} from "lucide-react";

import {
  getAllNexusBooks,
  nexusCategories
} from "../data/nexusBooks";

function Books() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const allBooks = getAllNexusBooks();

  const filteredBooks = useMemo(() => {
    return allBooks.filter((book) => {
      const matchesSearch = [
        book.title,
        book.author,
        book.category,
        book.language,
        book.isbn
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase().trim());

      const matchesCategory =
        selectedCategory === "All" ||
        book.category.toLowerCase() ===
          selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [allBooks, searchTerm, selectedCategory]);

  return (
    <div className="books-page">

      <div className="page-heading">
        <div>
          <h1>Explore Books</h1>
          <p>
            Discover and manage your complete library collection.
          </p>
        </div>
      </div>

      <div className="books-toolbar">

        <div className="books-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by title, author or ISBN..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <button className="filter-button">
          <SlidersHorizontal size={18} />
          Filters
        </button>

      </div>

      <div className="category-filters">

        <button
          className={selectedCategory === "All" ? "category-active" : ""}
          onClick={() => setSelectedCategory("All")}
        >
          All Books
        </button>

        {nexusCategories.map((category) => (
          <button
            key={category.id}
            className={
              selectedCategory === category.name
                ? "category-active"
                : ""
            }
            onClick={() => setSelectedCategory(category.name)}
          >
            {category.name}
          </button>
        ))}

      </div>

      <div className="books-results-heading">
        <div>
          <h2>Library Collection</h2>
          <p>
            Showing {filteredBooks.length} of {allBooks.length} books
          </p>
        </div>
      </div>

      {filteredBooks.length > 0 ? (

        <div className="book-grid">

          {filteredBooks.map((book) => (

            <div className="book-card" key={book.id}>

              <div
                className="book-cover"
                style={{
                  background: book.coverColor || "#312e81"
                }}
              >
                <BookOpen size={42} />

                <span>NEXUS LIBRARY</span>
              </div>

              <div className="book-card-content">

                <span className="book-category">
                  {book.category}
                </span>

                <h3>{book.title}</h3>

                <p className="book-author">
                  By {book.author}
                </p>

                <div className="book-details">
                  <span>{book.language}</span>
                  <span>{book.year || "Year unavailable"}</span>
                </div>

                <div className="book-availability">
                  <BookMarked size={15} />

                  <span>
                    {book.availableCopies} of {book.totalCopies} available
                  </span>
                </div>

                <span
                  className={
                    book.availableCopies > 0
                      ? "availability-status available"
                      : "availability-status unavailable"
                  }
                >
                  {book.availableCopies > 0
                    ? "Available"
                    : "Unavailable"}
                </span>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="books-empty-state">

          <div className="empty-icon">
            <BookOpen size={35} />
          </div>

          <h2>No books found</h2>

          <p>
            Try another search term or select a different category.
          </p>

          <button
            className="primary-button"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}
          >
            Clear Filters
          </button>

        </div>

      )}

    </div>
  );
}

export default Books;