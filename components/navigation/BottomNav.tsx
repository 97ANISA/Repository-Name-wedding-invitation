"use client";

import {
  FaHome,
  FaHeart,
  FaImages,
  FaCalendarAlt,
  FaBookOpen,
  FaClock,
} from "react-icons/fa";

const menus = [
  {
    id: "hero",
    title: "Home",
    icon: FaHome,
  },
  {
    id: "countdown",
    title: "Count",
    icon: FaClock,
  },
  {
    id: "couple",
    title: "Couple",
    icon: FaHeart,
  },
  {
    id: "story",
    title: "Story",
    icon: FaBookOpen,
  },
  {
    id: "event",
    title: "Event",
    icon: FaCalendarAlt,
  },
  {
    id: "gallery",
    title: "Gallery",
    icon: FaImages,
  },
];

export default function BottomNav() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-6 rounded-full border border-white/40 bg-white/80 px-6 py-4 shadow-2xl backdrop-blur-xl">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <button
              key={menu.id}
              onClick={() => scrollTo(menu.id)}
              className="flex flex-col items-center text-[#8A9A5B] transition-all duration-300 hover:scale-110 hover:text-[#6F7E47]"
            >
              <Icon size={18} />

              <span className="mt-1 text-[10px]">
                {menu.title}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}