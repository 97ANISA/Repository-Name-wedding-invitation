"use client";

import { ReactNode, useEffect, useState } from "react";

interface PhonePreviewProps {
  children: ReactNode;
}

export default function PhonePreview({
  children,
}: PhonePreviewProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768);
    };

    check();

    window.addEventListener("resize", check);

    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#EDEAE3] p-6 lg:p-10">
      <div className="relative">
        <div className="absolute inset-0 scale-95 rounded-[48px] bg-black/20 blur-3xl" />

        <div
          className="
            relative
            aspect-[390/844]
            w-[460px]
            overflow-hidden
            rounded-[48px]
            border-[10px]
            border-black
            bg-white
            shadow-[0_30px_80px_rgba(0,0,0,.25)]
          "
        >
          <div className="absolute left-1/2 top-3 z-[999] h-7 w-32 -translate-x-1/2 rounded-full bg-black" />

          <div className="h-full overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}