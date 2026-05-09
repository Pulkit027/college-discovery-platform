"use client";

import { useState } from "react";
import colleges from "../../data/colleges";

export default function ComparePage() {
  const [first, setFirst] = useState(colleges[0]);
  const [second, setSecond] = useState(colleges[1]);

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">
        Compare Colleges
      </h1>

      <div className="flex gap-4 mb-8">
        <select
          value={first.id}
          onChange={(e) =>
            setFirst(
              colleges.find(
                (c) => c.id === Number(e.target.value)
              )!
            )
          }
          className="border p-3 rounded bg-black"
        >
          {colleges.map((college) => (
            <option key={college.id} value={college.id}>
              {college.name}
            </option>
          ))}
        </select>

        <select
          value={second.id}
          onChange={(e) =>
            setSecond(
              colleges.find(
                (c) => c.id === Number(e.target.value)
              )!
            )
          }
          className="border p-3 rounded bg-black"
        >
          {colleges.map((college) => (
            <option key={college.id} value={college.id}>
              {college.name}
            </option>
          ))}
        </select>
      </div>

      <table className="w-full border">
        <tbody>
          <tr className="border">
            <td className="p-4 font-bold">College</td>
            <td>{first.name}</td>
            <td>{second.name}</td>
          </tr>

          <tr className="border">
            <td className="p-4 font-bold">Location</td>
            <td>{first.location}</td>
            <td>{second.location}</td>
          </tr>

          <tr className="border">
            <td className="p-4 font-bold">Fees</td>
            <td>₹{first.fees}</td>
            <td>₹{second.fees}</td>
          </tr>

          <tr className="border">
            <td className="p-4 font-bold">Placement</td>
            <td>{first.placements}</td>
            <td>{second.placements}</td>
          </tr>

          <tr className="border">
            <td className="p-4 font-bold">Rating</td>
            <td>{first.rating}</td>
            <td>{second.rating}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}