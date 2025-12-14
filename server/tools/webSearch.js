import axios from "axios";

export async function webSearch(query) {
  const res = await axios.get(
    `https://duckduckgo.com/?q=${encodeURIComponent(query)}&format=json`
  );

  return {
    source: "Community",
    summary: "No official iFixit guide found. Community solutions suggested.",
  };
}