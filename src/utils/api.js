import axios from "axios";
export const fetchDataFromApi = async (resource, params = {}) => {
  try {
    const query = new URLSearchParams({
      resource,
      ...Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== null),
      ),
    });
    const { data } = await axios.get("/api/tmdb?" + query.toString(), {
      timeout: 12000,
    });
    if (!data || typeof data !== "object" || data.error)
      throw new Error("Movie data unavailable.");
    return data;
  } catch {
    window.dispatchEvent(new Event("movix-data-error"));
    return {
      error: true,
      results: [],
      genres: [],
      total_pages: 0,
      total_results: 0,
      images: { secure_base_url: "https://image.tmdb.org/t/p/" },
    };
  }
};
