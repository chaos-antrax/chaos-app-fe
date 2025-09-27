"use client";
import { useBook } from "@/lib/BookContext";
import React from "react";

const DetailsBackground = () => {
  const { isOpen, selectedBook } = useBook();

  return (
    <div
      className={`h-screen w-screen bg-yellow-300 text-4xl top-0 -left-full absolute ${
        isOpen
          ? "left-0 transition-all duration-500"
          : "transition-all duration-500"
      }`}
    ></div>
  );
};

export default DetailsBackground;
