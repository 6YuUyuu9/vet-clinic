"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [pets, setPets] = useState<any[]>([]);

  useEffect(() => {
    const fetchPets = async () => {
      const { data, error } = await supabase
        .from("pets")
        .select("*");

      if (error) {
        console.error("Error fetching pets:", error);
      } else {
        setPets(data || []);
      }
    };

    fetchPets();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Pet List</h1>
      <pre>{JSON.stringify(pets, null, 2)}</pre>
    </div>
  );
}