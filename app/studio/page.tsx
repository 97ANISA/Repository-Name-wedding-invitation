"use client";

import Link from "next/link";

const menus = [
  "General",
  "Couple",
  "Event",
  "Gallery",
  "Gift",
  "RSVP",
  "Wishes",
  "Music",
  "Theme",
  "Settings",
];

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-[#F5F3EF]">
      <div className="grid min-h-screen grid-cols-[280px_1fr]">

        {/* Sidebar */}

        <aside className="border-r bg-white p-8">

          <h1 className="text-3xl">
            Wedding Studio
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            CMS Dashboard
          </p>

          <div className="mt-10 space-y-2">

            {menus.map((menu) => (

              <button
                key={menu}
                className="
                  w-full
                  rounded-xl
                  px-4
                  py-3
                  text-left
                  transition
                  hover:bg-[#8A9A5B]
                  hover:text-white
                "
              >
                {menu}
              </button>

            ))}

          </div>

        </aside>

        {/* Content */}

        <section className="p-10">

          <div className="rounded-[32px] bg-white p-10 shadow">

            <h2 className="text-4xl">
              Welcome 👋
            </h2>

            <p className="mt-4 text-gray-600">
              Pilih menu di sebelah kiri untuk mulai mengedit undangan.
            </p>

            <Link
              href="/"
              className="
                mt-10
                inline-flex
                rounded-full
                bg-[#8A9A5B]
                px-8
                py-4
                text-white
              "
            >
              Preview Website
            </Link>

          </div>

        </section>

      </div>
    </main>
  );
}