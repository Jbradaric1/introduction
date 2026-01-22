"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AdminTable({ refresh }) {
  const [animals, setAnimals] = useState([]);

  // fetch animals from Supabase
  const fetchAnimals = async () => {
    const { data, error } = await supabase
      .from("animals")
      .select("*")
      .order("id");

    if (error) console.error(error);
    else {
      // dodaj flag 'editing' po retku
      const withEditing = data.map(a => ({ ...a, editing: false }));
      setAnimals(withEditing);
    }
  };

  useEffect(() => {
    fetchAnimals();
  }, [refresh]);

  // toggle editing
  const handleToggleEdit = (id) => {
    setAnimals(prev =>
      prev.map(a => (a.id === id ? { ...a, editing: !a.editing } : a))
    );
  };

  // change only local state
  const handleChange = (id, field, value) => {
    setAnimals(prev =>
      prev.map(a =>
        a.id === id ? { ...a, [field]: value } : a
      )
    );
  };

  // save changes to Supabase
  const handleSave = async (animal) => {
    const { error } = await supabase
      .from("animals")
      .update({
        name: animal.name,
        average_weight: animal.average_weight,
      })
      .eq("id", animal.id);

    if (error) alert("Update failed: " + error.message);
    else {
      alert("Animal updated!");
      // disable editing after save
      setAnimals(prev =>
        prev.map(a => (a.id === animal.id ? { ...a, editing: false } : a))
      );
      fetchAnimals();
    }
  };

  // delete animal
  const handleDelete = async (id) => {
    const { error } = await supabase
      .from("animals")
      .delete()
      .eq("id", id);

    if (error) alert(error.message);
    else fetchAnimals();
  };

  return (
    <div className="overflow-x-auto shadow-lg rounded-lg">
      <table className="min-w-full bg-white border border-gray-200">
        <thead className="bg-blue-100 text-blue-800 uppercase text-sm font-bold">
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Weight (kg)</th>
            <th className="border px-4 py-2">Image</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {animals.map((animal) => (
            <tr key={animal.id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">
                <input
                  type="text"
                  value={animal.name}
                  onChange={(e) => handleChange(animal.id, "name", e.target.value)}
                  disabled={!animal.editing} // disable dok nije kliknuto Update
                  className={`border px-2 py-1 w-full rounded focus:outline-none bg-gray-300 focus:ring-2 focus:ring-blue-400 transition ${!animal.editing ? "bg-gray-600" : "bg-white"}`}
                />
              </td>

              <td className="border px-4 py-2">
                <input
                  type="number"
                  value={animal.average_weight}
                  onChange={(e) => handleChange(animal.id, "average_weight", e.target.value)}
                  disabled={!animal.editing}
                  className={`border px-2 py-1 w-full rounded focus:outline-none bg-gray-300 focus:ring-2 focus:ring-blue-400 transition ${!animal.editing ? "bg-gray-600" : "bg-white"}`}
                />
              </td>

              <td className="border px-4 py-2">
                {animal.image && (
                  <img src={animal.image} alt={animal.name} className="w-24 rounded-lg" />
                )}
              </td>

              <td className="border px-4 py-2 flex gap-2">
                {/* Update button */}
                {!animal.editing && (
                  <button
                    onClick={() => handleToggleEdit(animal.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    Update
                  </button>
                )}

                {/* Save button appears only when editing */}
                {animal.editing && (
                  <button
                    onClick={() => handleSave(animal)}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                  >
                    Save
                  </button>
                )}

                <button
                  onClick={() => handleDelete(animal.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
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
