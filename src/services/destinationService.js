import { API_BASE_URL } from "../config/api";

export const fetchDestinations = async (category) => {
  const url = category ? `${API_BASE_URL}/destinations?category=${category}` : `${API_BASE_URL}/destinations`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch destinations");
  }
  return res.json();
};
