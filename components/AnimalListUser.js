"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AnimalListUser() {
  const [animals, setAnimals] = useState([]);

  const fetchAnimals = async () => {
    const { data, error } = await supabase.from("animals").select("*");
    if (error) {
      console.error(error);
    } else {
      setAnimals(data);
    }
  };

  useEffect(() => {
    fetchAnimals();
  }, []);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2 text-gray-900">Name</th>
            <th className="border px-4 py-2 text-gray-900">Weight (kg)</th>
            <th className="border px-4 py-2 text-gray-900">Image</th>
          </tr>
        </thead>
        <tbody>
          {animals.map((animal) => (
            <tr key={animal.id}>
              <td className="border px-4 py-2">{animal.name}</td>
              <td className="border px-4 py-2">{animal.average_weight}</td>
              <td className="border px-4 py-2">
                {animal.image && (
                  <img
                    src={animal.image}
                    alt={animal.name}
                    width={100}
                    className="rounded"
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
