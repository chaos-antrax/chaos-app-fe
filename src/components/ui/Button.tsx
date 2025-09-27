import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "nav" | "details";
  children: React.ReactNode;
  onClick?: () => void;
}

const Button = ({ children, onClick, variant }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`${
        variant == "nav"
          ? "inline-flex items-center justify-center rounded-md p-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          : variant == "details"
          ? "relative cursor-pointer border p-6 text-xl font-extralight border-white/50 overflow-hidden before:absolute before:inset-0 before:bg-white/40 before:origin-right before:scale-x-0 before:transition-transform before:duration-200 hover:before:scale-x-100"
          : ""
      }`}
    >
      {children}
    </button>
  );
};

export default Button;
