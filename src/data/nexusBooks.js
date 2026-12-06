import fiction from "./books/fiction.js";
import nonFiction from "./books/nonFiction.js";
import kannadaFiction from "./books/kannadaFiction.js";
import kannadaNonFiction from "./books/kannadaNonFiction.js";
import competitiveExams from "./books/competitiveExams.js";

/* CENTRAL BOOK COLLECTION */

const nexusBooks = [
  ...fiction,
  ...nonFiction,
  ...kannadaFiction,
  ...kannadaNonFiction,
  ...competitiveExams
];

/* BOOK CATEGORIES */

export const nexusCategories = [
  {
    id: "fiction",
    name: "Fiction",
    subtitle: "English Fiction Collection",
    description: "Novels, mystery, adventure, romance and classics.",
    language: "English",
    icon: "BookOpen",
    color: "#8b5cf6"
  },
  {
    id: "non-fiction",
    name: "Non-Fiction",
    subtitle: "English Non-Fiction Collection",
    description: "Autobiographies, biographies and inspiration.",
    language: "English",
    icon: "BookMarked",
    color: "#0ea5e9"
  },
  {
    id: "kannada-fiction",
    name: "Kannada Fiction",
    subtitle: "ಕನ್ನಡ ಕಾಲ್ಪನಿಕ ಸಾಹಿತ್ಯ",
    description: "ಕನ್ನಡ ಕಾದಂಬರಿಗಳು, ನಾಟಕಗಳು ಮತ್ತು ಕವನಗಳು.",
    language: "Kannada",
    icon: "Library",
    color: "#f59e0b"
  },
  {
    id: "kannada-non-fiction",
    name: "Kannada Non-Fiction",
    subtitle: "ಕನ್ನಡ ಕಾಲ್ಪನಿಕವಲ್ಲದ ಸಾಹಿತ್ಯ",
    description: "ಆತ್ಮಕಥೆ, ಇತಿಹಾಸ, ಜೀವನಚರಿತ್ರೆ ಮತ್ತು ವಿಜ್ಞಾನ.",
    language: "Kannada",
    icon: "GraduationCap",
    color: "#10b981"
  },
  {
    id: "competitive-exams",
    name: "Competitive Exams",
    subtitle: "UPSC • KAS • Government Exams",
    description: "Study resources for competitive examinations.",
    language: "English",
    icon: "Trophy",
    color: "#ec4899"
  }
];

/* NORMALIZE BOOK DATA */

export const normalizeNexusBook = (book, index = 0) => {
  const totalCopies = Math.max(
    0,
    Number(book.totalCopies ?? book.copies ?? 1)
  );

  const availableCopies = Math.min(
    totalCopies,
    Math.max(
      0,
      Number(book.availableCopies ?? book.available ?? totalCopies)
    )
  );

  return {
    ...book,
    id: String(book.id ?? `NEXUS-${index + 1}`),
    title: book.title ?? book.name ?? "Untitled Book",
    author: book.author ?? "Unknown Author",
    category: book.category ?? "General",
    language: book.language ?? "English",
    genre: book.genre ?? "General Reading",
    description: book.description ?? "Explore this book in the NEXUS library.",
    isbn: book.isbn ?? "",
    shelf: book.shelf ?? book.location ?? "Not Assigned",
    publisher: book.publisher ?? "Not Available",
    year: book.year ?? null,
    rating: Number(book.rating ?? 0),
    totalCopies,
    availableCopies,
    issuedCopies: totalCopies - availableCopies,
    status: availableCopies > 0 ? "Available" : "Unavailable",
    coverColor: book.coverColor ?? "#312e81",
    featured: Boolean(book.featured ?? false),
    createdAt: book.createdAt ?? new Date().toISOString()
  };
};

/* COMPLETE BOOK COLLECTION */

const completeBookCollection = nexusBooks.map(
  (book, index) => normalizeNexusBook(book, index)
);

/* GET ALL BOOKS */

export const getAllNexusBooks = () => {
  return completeBookCollection;
};

/* FILTER BY CATEGORY */

export const getBooksByCategory = (category) => {
  if (!category || category === "All") {
    return completeBookCollection;
  }

  return completeBookCollection.filter(
    (book) =>
      book.category.toLowerCase() === category.toLowerCase()
  );
};

/* FILTER BY LANGUAGE */

export const getBooksByLanguage = (language) => {
  if (!language || language === "All") {
    return completeBookCollection;
  }

  return completeBookCollection.filter(
    (book) =>
      book.language.toLowerCase() === language.toLowerCase()
  );
};

/* SEARCH BOOKS */

export const searchNexusBooks = (searchTerm) => {
  const term = String(searchTerm ?? "").trim().toLowerCase();

  if (!term) {
    return completeBookCollection;
  }

  return completeBookCollection.filter((book) => {
    const searchableContent = [
      book.id,
      book.title,
      book.author,
      book.category,
      book.language,
      book.genre,
      book.description,
      book.isbn,
      book.shelf,
      book.publisher
    ]
      .join(" ")
      .toLowerCase();

    return searchableContent.includes(term);
  });
};

/* FIND BOOK BY ID */

export const getNexusBookById = (id) => {
  return completeBookCollection.find(
    (book) => book.id === String(id)
  );
};

/* FIND BOOK BY TITLE */

export const getNexusBookByTitle = (title) => {
  return completeBookCollection.find(
    (book) =>
      book.title.toLowerCase() === String(title).toLowerCase()
  );
};

/* INVENTORY STATISTICS */

export const getNexusStatistics = () => {
  const totalTitles = completeBookCollection.length;

  const totalCopies = completeBookCollection.reduce(
    (sum, book) => sum + book.totalCopies,
    0
  );

  const availableCopies = completeBookCollection.reduce(
    (sum, book) => sum + book.availableCopies,
    0
  );

  const issuedCopies = totalCopies - availableCopies;

  const categories = nexusCategories.map((category) => {
    const books = completeBookCollection.filter(
      (book) => book.category === category.name
    );

    return {
      ...category,
      count: books.length,
      copies: books.reduce(
        (sum, book) => sum + book.totalCopies,
        0
      )
    };
  });

  return {
    totalTitles,
    totalCopies,
    availableCopies,
    issuedCopies,
    categoryCount: nexusCategories.length,
    categories
  };
};

/* FEATURED BOOKS */

export const getFeaturedBooks = (limit = 8) => {
  return completeBookCollection
    .filter((book) => book.featured)
    .slice(0, limit);
};

/* RECENT BOOKS */

export const getRecentBooks = (limit = 10) => {
  return [...completeBookCollection]
    .reverse()
    .slice(0, limit);
};

/* AVAILABLE BOOKS */

export const getAvailableBooks = () => {
  return completeBookCollection.filter(
    (book) => book.availableCopies > 0
  );
};

/* UNAVAILABLE BOOKS */

export const getUnavailableBooks = () => {
  return completeBookCollection.filter(
    (book) => book.availableCopies === 0
  );
};

/* UNIQUE AUTHORS */

export const getNexusAuthors = () => {
  return [
    ...new Set(
      completeBookCollection.map((book) => book.author)
    )
  ].sort();
};

/* UNIQUE GENRES */

export const getNexusGenres = () => {
  return [
    ...new Set(
      completeBookCollection.map((book) => book.genre)
    )
  ].sort();
};

/* SORT BOOKS */

export const sortNexusBooks = (
  books,
  sortBy = "title",
  direction = "asc"
) => {
  const sorted = [...books];

  sorted.sort((a, b) => {
    const first = String(a[sortBy] ?? "");
    const second = String(b[sortBy] ?? "");

    return first.localeCompare(second, undefined, {
      numeric: true,
      sensitivity: "base"
    });
  });

  if (direction === "desc") {
    sorted.reverse();
  }

  return sorted;
};

/* VALIDATE BOOK */

export const validateNexusBook = (book) => {
  const errors = [];

  if (!book.title?.trim()) {
    errors.push("Book title is required.");
  }

  if (!book.author?.trim()) {
    errors.push("Book author is required.");
  }

  if (!book.category?.trim()) {
    errors.push("Book category is required.");
  }

  if (Number(book.totalCopies) < 0) {
    errors.push("Total copies cannot be negative.");
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

/* FINAL EXPORTS */

export const nexusBookCount = completeBookCollection.length;
export const nexusBookCategories = nexusCategories;

export default completeBookCollection;