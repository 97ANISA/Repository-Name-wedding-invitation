import clsx from "clsx";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: Props) {
  return (
    <div
      className={clsx(
        "rounded-[32px] border border-white/60 bg-white/80 p-10 shadow-[0_20px_60px_rgba(0,0,0,.08)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_80px_rgba(0,0,0,.12)]",
        className
      )}
    >
      {children}
    </div>
  );
}