"use client";

import { useEffect, useState } from "react";

export default function AnimalList() {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    fetch("/api/animals")
      .then((res) => res.json())
      .then((data) => setAnimals(data));
  }, []);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Weight (kg)</th>
            <th className="border px-4 py-2">Image</th>
          </tr>
        </thead>
        <tbody>
          {animals.map((animal) => (
            <tr key={animal.id}>
              <td className="border px-4 py-2">{animal.name}</td>
              <td className="border px-4 py-2">{animal.average_weight}</td>
              <td className="border px-4 py-2">
                {animal.image && <img src={animal.image} alt={animal.name} width={100} />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
