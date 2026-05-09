"use client";

import { useState } from "react";
import colleges from "../data/colleges";
import Link from "next/link";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        College Discovery Platform
      </h1>

      <input
        type="text"
        placeholder="Search college..."
        className="border p-3 w-full mb-8 rounded"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-3 gap-6">
        {filteredColleges.map((college) => (
          <div
            key={college.id}
            className="border rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={college.image}
              alt={college.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="text-2xl font-bold">
                {college.name}
              </h2>

              <p>{college.location}</p>
              <p>Fees: ₹{college.fees}</p>
              <p>Rating: ⭐ {college.rating}</p>

              <Link href={`/college/${college.id}`}>
                <button className="mt-4 bg-black text-white px-4 py-2 rounded">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}