import { ReactNode } from "react";
import clsx from "clsx";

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
        "rounded-[40px] bg-white p-10 shadow-xl",
        className
      )}
    >
      {children}
    </div>
  );
}