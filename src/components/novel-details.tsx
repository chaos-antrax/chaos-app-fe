"use client";
import React from "react";
import Button from "./ui/Button";
import { useBook } from "@/lib/BookContext";

const NovelDetails = () => {
  const { isOpen, selectedBook } = useBook();

  return (
    <div
      className={`bg-red-300 aspect-[14/10] h-200 transition-all duration-700 flex ${
        isOpen ? "-translate-y-220" : ""
      }`}
    >
      <div className="absolute left-64 top-86 text-2xl font-light flex flex-col gap-2">
        <div>510 Chapters</div>
        <div>10/510 translated</div>
      </div>
      <div className="w-full h-full items-end justify-end flex">
        <div className="max-w-4/5">
          <div className="left-64 top-116 text-xl absolute w-full max-w-3xl font-extralight">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Ut enim ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Ut enim ad minim veniam, quis nostrud exercitation
            ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </div>
          <div className="gap-4 flex p-4 items-end justify-end">
            <Button variant="details">Check for Updates</Button>
            <Button variant="details">View Chapters</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NovelDetails;
