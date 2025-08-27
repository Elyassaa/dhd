import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

export const SearchBar = ({ setResults }) => {

    const [input, setInput] = useState("");
    
    const fetchData = (value) => {
        fetch("./wilayas.json")
        .then((response) => response.json())
        .then((json) => {
            console.log("Fetched data:", json);
            const results = json.wilayas.filter((w) => {
                return (value &&w &&
                    (
                    // search by name 
                    (w.name && w.name.toLowerCase().includes(value.toLowerCase())) ||
                    // search by ID (partial match)
                    w.id.toString().includes(value) )
                );
            });   setResults(results);
        });
    };

  const handleChange = (value) => {
    setInput(value);
    console.log("Input changed:", value);
    fetchData(value);
  };

  return (
    <div>

    <div className="search-main">
      <p className="title">Wilaya:</p>
      <div className="input-wrapper flex items-center gap-2">
        <input
          className="search-bar"
          placeholder="Wilaya"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          />
        <FaSearch id="search-icon" className="text-gray-500" />
      </div>
    </div>
             </div>
  );
};
