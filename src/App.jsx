import { MdDarkMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";
import { SearchBar } from "./components/SearchBar";
import { FaShippingFast } from "react-icons/fa";
import alba from "./assets/alba.png"; // import image

import React, { useState, useEffect } from "react";
import { SearchResultsList } from "./components/SearchResultsList";
import { ResultPart } from "./components/ResultPart"; // ✅ only import ResultPart

export default function App() {
  const [results, setResults] = useState([]);
  const [selectedWilaya, setSelectedWilaya] = useState(null);

  const [mode, setMode] = useState("light");

  function handleMode() {
    setMode(mode === "light" ? "dark" : "light");
  }

  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  return (
    <div className="my-main">
      {/* Header */}
      <div className="my-header">
        <div onClick={handleMode} className="theme">
          {mode === "light" ? (
            <MdDarkMode className="darkIcon" size={40} />
          ) : (
            <CiLight className="lightIcon" size={40} />
          )}
        </div>

        <div className="logo-page">
          <a href="https://linktr.ee/Albababy_22?utm_source=linktree_profile_share&ltsid=4fc45c41-e4b6-4c80-82d6-c1c07e457122" target="_blank" rel="noopener noreferrer">
            <img src={alba} alt="Logo" />
          </a>
        </div>

        <div className="dhd-logo">
          <a href="https://web.facebook.com/p/DHD-Livraison-Sidi-bel-abbes-100083543613735/?locale=fr_FR&_rdc=1&_rdr#" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center">
            <FaShippingFast size={25} className="ml-2" />
            <p className="text-sm">DHD_22</p>
          </a>
        </div>
      </div>

      {/* Body */}
      <div className="card">
        <SearchBar setResults={setResults} />
        {!selectedWilaya && (
    <SearchResultsList results={results} onSelect={setSelectedWilaya} />
  )}

{selectedWilaya && (
  <div>
    <ResultPart result={selectedWilaya} />
    <button
      onClick={() => setSelectedWilaya(null)}
      className="my-3 px-3 py-1 bg-blue-500 text-white rounded"
    >
      ⬅️ رجوع
    </button>
  </div>)}


      </div>
    </div>
  );
}
