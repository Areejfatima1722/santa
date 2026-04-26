"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");
  const [filter, setFilter] = useState("all");

  const skills = [
    { name: "Next.js", type: "frontend" },
    { name: "React", type: "frontend" },
    { name: "Node.js", type: "backend" },
  ];

  const filtered =
    filter === "all" ? skills : skills.filter((s) => s.type === filter);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex justify-between p-4 bg-black">
        <h1>Portfolio</h1>
        <div>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
        </div>
      </nav>

      {page === "home" && (
        <div className="p-6 text-center">
          <h1 className="text-3xl">My Skills</h1>

          <div className="space-x-2 mt-4">
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("frontend")}>Frontend</button>
            <button onClick={() => setFilter("backend")}>Backend</button>
          </div>

          <div className="mt-6">
            {filtered.map((s, i) => (
              <div key={i} className="p-2 bg-gray-700 m-2">
                {s.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {page === "about" && <div className="p-6">About Me Page</div>}
    </div>
  );
}