"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function Button({
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`
        w-full
        rounded-full
        bg-[#8A9A5B]
        py-4
        text-white
        font-medium
        shadow-lg
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:opacity-90
        active:scale-[0.98]
        ${className}
      `}
    >
      {children}
    </button>
  );
}