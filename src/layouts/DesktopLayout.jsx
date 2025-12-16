import React from "react";

export default function DesktopLayout({ children }){
  return (
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-12 gap-6 py-8">
      <aside className="col-span-3 bg-white p-4 rounded-xl2 shadow-soft sticky top-20 h-fit">
        <nav className="flex flex-col gap-3">
          <a className="text-sm text-gray-700 hover:text-celestial-600">Overview</a>
          <a className="text-sm text-gray-700 hover:text-celestial-600">Announcements</a>
          <a className="text-sm text-gray-700 hover:text-celestial-600">Events</a>
          <a className="text-sm text-gray-700 hover:text-celestial-600">Media</a>
          <a className="text-sm text-gray-700 hover:text-celestial-600">Members</a>
        </nav>
      </aside>

      <main className="col-span-9">
        {children}
      </main>
    </div>
  );
}
