"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AdminForm({ onSaved }) {
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = "";

    if (file) {
      const fileName = `${Date.now()}_${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("animal-images")
        .upload(fileName, file);

      if (uploadError) {
        alert(uploadError.message);
        setLoading(false);
        return;
      }

      const { data } = supabase.storage.from("animal-images").getPublicUrl(fileName);
      imageUrl = data.publicUrl;
    }

    const { error } = await supabase.from("animals").insert([{ name, average_weight: weight, image: imageUrl }]);

    if (error) alert(error.message);
    else {
      setName("");
      setWeight("");
      setFile(null);
      onSaved();
    }
    setLoading(false);
  };

  return (
    <form className="mb-6 p-4 bg-white rounded-lg shadow-md" onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold mb-2 text-blue-600">Add New Animal</h2>
      <div className="mb-2">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="number"
          placeholder="Average Weight"
          className="border p-2 w-full rounded"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />
      </div>
      <div className="mb-4">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      </div>
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
