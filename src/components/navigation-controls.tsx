import React from "react";
import logo from "@/app/favicon.ico";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { BookOpen, ChartNoAxesGantt } from "lucide-react";
import Button from "./ui/Button";

const NavigationControls = () => {
  return (
    <div className="max-w-fit p-16 flex flex-col justify-between h-screen absolute">
      <div className="items-center justify-center flex gap-4 font-mono text-2xl tracking-wider">
        <Button variant="nav">
          <Image src={logo} alt="logo" className="h-8 w-8" />
        </Button>
        <span className="absolute left-40 text-nowrap">Chaos Translations</span>
      </div>
      <div className="flex flex-col justify-between h-fit gap-20">
        <Button variant="nav">
          <BookOpen className="h-8 w-8 inline-block" />
        </Button>
        <Button variant="nav">
          <ChartNoAxesGantt className="h-8 w-8 inline-block" />
        </Button>
      </div>
      <ThemeToggle />
    </div>
  );
};

export default NavigationControls;
