"use client";

import React, { useRef, useState } from "react";
import { useDraggable } from "react-use-draggable-scroll";
import { useBook } from "@/lib/BookContext";

const novels = [
  {
    id: 1,
    title: "Novel One Title is Long",
    author: "Author A",
    date: "2023-10-01",
  },
  { id: 2, title: "Novel Two", author: "Author B", date: "2023-11-15" },
  { id: 3, title: "Novel Three", author: "Author C", date: "2024-01-20" },
  { id: 4, title: "Novel One", author: "Author A", date: "2023-10-01" },
  { id: 5, title: "Novel Two", author: "Author B", date: "2023-11-15" },
  { id: 6, title: "Novel Three", author: "Author C", date: "2024-01-20" },
];

const BooksLibrary = () => {
  const ref = useRef<HTMLDivElement>(null!);
  const { events } = useDraggable(ref); // hook gives you mouse/touch handlers

  const { selectedBook, setSelectedBook, isOpen, setIsOpen } = useBook();

  const handleBookClick = (bookId: number) => {
    setSelectedBook(bookId);
    setIsOpen(!isOpen);
  };

  return (
    <div
      ref={ref}
      {...events}
      className={`relative flex max-w-10/12 select-none scrollbar-hide z-10 w-full transition-all ${
        isOpen ? "overflow-visible" : "overflow-x-scroll"
      }`}
    >
      {novels.map((novel) => (
        <div
          key={novel.id}
          className={`
        flex gap-4 w-full text-nowrap transition-all duration-500 ease-in-out
        ${
          isOpen
            ? novel.id === selectedBook
              ? "left-160 absolute translate-y-16 origin-bottom scale-150 opacity-100"
              : "translate-x-full opacity-0"
            : "translate-x-0 opacity-100"
        }
      `}
        >
          <div
            onClick={() => handleBookClick(novel.id)}
            className="bg-blue-300 aspect-[2/3] h-90"
          />
          <div
            className={`flex flex-col gap-4 justify-center transition-all text-wrap duration-700  ${
              isOpen && selectedBook == novel.id
                ? "-translate-y-20 w-128"
                : "w-56"
            }`}
          >
            <span
              className={` transition-all duration-700 ${
                isOpen ? "text-6xl -translate-y-14 translate-x-10" : "text-2xl"
              }`}
            >
              {novel.title}
            </span>
            <span
              className={` transition-all duration-700 ${
                isOpen
                  ? "text-3xl -translate-y-10 font-extralight translate-x-110"
                  : ""
              }`}
            >
              {novel.author}
            </span>
            <span
              className={` transition-all duration-700 ${
                isOpen
                  ? "text-md -translate-y-10 font-extralight translate-x-118"
                  : ""
              }`}
            >
              {novel.date}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BooksLibrary;
