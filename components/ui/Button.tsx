import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface Props
  extends ButtonHTMLAttributes<HTMLButtonElement> {}

export default function Button({
  className,
  children,
  ...props
}: Props) {
  return (
    <button
      {...props}
      className={clsx(
        "rounded-full bg-[#8A9A5B] px-8 py-4 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#6F7E47] hover:shadow-xl",
        className
      )}
    >
      {children}
    </button>
  );
}