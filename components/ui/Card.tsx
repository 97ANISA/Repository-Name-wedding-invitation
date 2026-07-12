import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-[24px]
        sm:rounded-[32px]
        bg-white/80
        p-5
        sm:p-6
        lg:p-8
        shadow-[0_20px_60px_rgba(0,0,0,.08)]
        backdrop-blur-md
        transition-all
        duration-500
        ${className}
      `}
    >
      {children}
    </div>
  );
}