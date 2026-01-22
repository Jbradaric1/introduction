"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AnimalListAdmin({ refresh }) {
  const [animals, setAnimals] = useState([]);

  const fetchAnimals = async () => {
    const { data, error } = await supabase.from("animals").select("*");
    if (error) console.error(error);
    else setAnimals(data);
  };

  useEffect(() => {
    fetchAnimals();
  }, [refresh]);

  const handleDelete = async (id) => {
    const { error } = await supabase.from("animals").delete().eq("id", id);
    if (error) alert(error.message);
    else fetchAnimals();
  };

  const handleUpdate = async (id, field, value) => {
    const { error } = await supabase.from("animals").update({ [field]: value }).eq("id", id);
    if (error) alert(error.message);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Weight (kg)</th>
            <th className="border px-4 py-2">Image</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {animals.map((animal) => (
            <tr key={animal.id}>
              <td className="border px-4 py-2">
                <input
                  type="text"
                  className="border px-1 py-1 w-full"
                  value={animal.name}
                  onChange={(e) => handleUpdate(animal.id, "name", e.target.value)}
                />
              </td>
              <td className="border px-4 py-2">
                <input
                  type="number"
                  className="border px-1 py-1 w-full"
                  value={animal.average_weight}
                  onChange={(e) => handleUpdate(animal.id, "average_weight", e.target.value)}
                />
              </td>
              <td className="border px-4 py-2">
                {animal.image && <img src={animal.image} alt={animal.name} width={100} />}
              </td>
              <td className="border px-4 py-2">
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => handleDelete(animal.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
