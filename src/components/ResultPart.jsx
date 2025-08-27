import React from "react";
import { MdContentCopy } from "react-icons/md";

export const ResultPart = ({ result }) => {
  const handleCopy = () => {
    const text = `${result.id} - ${result.name}\n🏠 للمنزل: ${
      result.price_home === 0 ? "غير متوفر" : result.price_home + " دج"
    }\n🏢 للمكتب: ${
      result.price_office === 0 ? "غير متوفر" : result.price_office + " دج"
    }`;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text);
      alert("Copied to clipboard ✅");
    } else {
      // 📱 fallback for mobile
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      alert("Copied to clipboard ✅");
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto my-5 p-5 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition duration-300 hover:shadow-2xl">
      {/* Copy Icon */}
      <MdContentCopy
        size={22}
        className="absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-blue-500 transition"
        onClick={handleCopy}
      />

      {/* Title */}
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
        {result.id} - {result.name}
      </h2>

      {/* Prices */}
      <div className="space-y-2">
        <p className="text-gray-700 dark:text-gray-300">
          🏠 للمنزل:{" "}
          <span className="font-semibold text-green-600 dark:text-green-400">
            {result.price_home === 0 ? "غير متوفر" : `${result.price_home} دج`}
          </span>
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          🏢 للمكتب:{" "}
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            {result.price_office === 0
              ? "غير متوفر"
              : `${result.price_office} دج`}
          </span>
        </p>
      </div>
    </div>
  );
};
