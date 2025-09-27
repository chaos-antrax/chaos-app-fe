"use client";

import React, { createContext, useContext, useState } from "react";

type BookContextType = {
  selectedBook: number | null;
  isOpen: boolean;
  setSelectedBook: (id: number | null) => void;
  setIsOpen: (open: boolean) => void;
};

const BookContext = createContext<BookContextType | undefined>(undefined);

export const BookProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedBook, setSelectedBook] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BookContext.Provider
      value={{ selectedBook, isOpen, setSelectedBook, setIsOpen }}
    >
      {children}
    </BookContext.Provider>
  );
};

export const useBook = () => {
  const context = useContext(BookContext);
  if (!context) throw new Error("useBook must be used within BookProvider");
  return context;
};
