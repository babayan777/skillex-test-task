import { API_BASE } from "../constants/api";

export async function fetchProducts(params = {}) {
  const query = new URLSearchParams();

  if (params.page) query.set("page", params.page);
  if (params.limit) query.set("limit", params.limit);
  if (params.category) query.set("category", params.category);
  if (params.brand) query.set("brand", params.brand);
  if (params.minPrice) query.set("minPrice", params.minPrice);
  if (params.maxPrice) query.set("maxPrice", params.maxPrice);
  if (params.minRating) query.set("minRating", params.minRating);

  const res = await fetch(`${API_BASE}/products?${query.toString()}`);

  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function fetchFilters() {
  const res = await fetch(`${API_BASE}/filters`);
  if (!res.ok) throw new Error("Failed to fetch filters");
  return res.json();
}
