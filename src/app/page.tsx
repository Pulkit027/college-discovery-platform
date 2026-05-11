"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<number[]>([]);

  useEffect(() => {
    async function fetchColleges() {
      try {
        const response = await fetch("/api/colleges");

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        setColleges(data);
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchColleges();
  }, []);
useEffect(() => {
  const stored = localStorage.getItem("savedColleges");

  if (stored) {
    setSaved(JSON.parse(stored));
  }
}, []);
function toggleSave(id: number) {
  let updatedSaved;

  if (saved.includes(id)) {
    updatedSaved = saved.filter(
      (savedId) => savedId !== id
    );
  } else {
    updatedSaved = [...saved, id];
  }

  setSaved(updatedSaved);

  localStorage.setItem(
    "savedColleges",
    JSON.stringify(updatedSaved)
  );
}
  const filteredColleges = colleges.filter((college: any) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-10 text-2xl">
        Loading colleges...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-2xl text-red-500">
        {error}
      </div>
    );
  }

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
        {filteredColleges.map((college: any) => (
          <div
            key={college.id}
            className="border rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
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
                <button className="mt-4 bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded">
                  View Details
                </button>
              </Link>
              <button
  onClick={() => toggleSave(college.id)}
  className="mt-2 ml-2 bg-gray-800 text-white px-4 py-2 rounded"
>
  {saved.includes(college.id)
    ? "Saved"
    : "Save"}
</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}