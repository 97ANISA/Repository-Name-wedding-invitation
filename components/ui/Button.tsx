import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function Button({
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "rounded-full bg-[#8A9A5B] px-8 py-3 text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}