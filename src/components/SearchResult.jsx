import React from "react";

export const SearchResult = ({ result, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(result)} // ⬅️ sends clicked wilaya to parent
      className="p-2 border-b cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
    >
      <p className="font-semibold">{result.id} - {result.name}</p>
    </div>
  );
};
