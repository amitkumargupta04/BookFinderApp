import React, { useState } from "react";
import axios from "axios";
import BookCard from "./BookCard";

function Book() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const getBooks = async () => {
    if (!search) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://openlibrary.org/search.json?title=${search}`
      );
      setBooks(res.data.docs.slice(0, 20));
    } catch (error) {
      console.error("Book fetch error", error);
    }
    setLoading(false);
  };

  return (
    <div className="p-4">
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="Search Book"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
        <button
          onClick={getBooks}
          className="bg-red-400 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-gray-600">Searching books...</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {books.length > 0
          ? books.map((book, index) => (
              <BookCard
                key={index}
                title={book.title}
                author={book.author_name?.[0]}
                year={book.first_publish_year}
                coverId={book.cover_i}
              />
            ))
          : !loading && (
              <div className="col-span-full text-center mt-10 text-gray-600">
                <p className="text-lg font-medium">📚 No books found</p>
                <p className="text-sm">Try searching with a different title.</p>
              </div>
            )}
      </div>
    </div>
  );
}

export default Book;
