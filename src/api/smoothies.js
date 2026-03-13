import { supabase } from "../config/supabaseClient";

export async function logESPEvent() {

  const { data, error } = await supabase
    .from("smoothies")
    .insert([
      {
        title: "esp",
        method: "electric",
        rating: 3
      }
    ]);

  if (error) {
    console.error("Insert failed:", error);
  } else {
    console.log("Inserted row:", data);
  }

}