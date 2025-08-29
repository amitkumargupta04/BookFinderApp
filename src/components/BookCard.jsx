import React from "react";

function BookCard({ title, author, year, coverId }) {
  return (
    <div className="border p-3 rounded shadow hover:shadow-lg transition">
      <img
        src={
          coverId
            ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
            : "https://via.placeholder.com/150"
        }
        alt={title}
        className="w-full h-48 object-cover mb-2 rounded"
      />
      <h2 className="font-bold text-lg">{title}</h2>
      <p className="text-sm text-gray-600">{author || "Unknown Author"}</p>
      <p className="text-sm text-gray-500">{year || "N/A"}</p>
    </div>
  );
}

export default BookCard;
