"use client";

import { useBook } from "@/lib/BookContext";
import React from "react";

const LibraryHeader = () => {
  const { isOpen, selectedBook } = useBook();

  return (
    <div className="w-2/3 h-2/3 relative">
      <div
        className={`w-full h-full bg-[#f6ece1] transition-all duration-700 ${
          isOpen ? "translate-x-400" : ""
        }`}
      ></div>
      <span
        className={`text-6xl absolute left-[-69px] top-14 transition-all duration-700 ${
          isOpen ? "-translate-x-300" : ""
        }`}
      >
        Your Translation Library
      </span>
    </div>
  );
};

export default LibraryHeader;
