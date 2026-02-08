import { fetchProducts, fetchFilters } from "./products";

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("fetchProducts", () => {
  const mockResponse = {
    data: [{ id: 1, name: "Product 1" }],
    pagination: { page: 1, limit: 6, total: 1, totalPages: 1 },
  };

  it("fetches products without params", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await fetchProducts();

    expect(global.fetch).toHaveBeenCalledTimes(1);
    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain("/api/products?");
    expect(result).toEqual(mockResponse);
  });

  it("includes page and limit params", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    await fetchProducts({ page: 2, limit: 6 });

    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain("page=2");
    expect(calledUrl).toContain("limit=6");
  });

  it("includes filter params when provided", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    await fetchProducts({
      page: 1,
      limit: 6,
      category: "Electronics",
      brand: "Apple",
      minPrice: 100,
      maxPrice: 500,
      minRating: 4,
    });

    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).toContain("category=Electronics");
    expect(calledUrl).toContain("brand=Apple");
    expect(calledUrl).toContain("minPrice=100");
    expect(calledUrl).toContain("maxPrice=500");
    expect(calledUrl).toContain("minRating=4");
  });

  it("omits falsy filter params", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    await fetchProducts({ page: 1, limit: 6, category: "", brand: "" });

    const calledUrl = global.fetch.mock.calls[0][0];
    expect(calledUrl).not.toContain("category");
    expect(calledUrl).not.toContain("brand");
  });

  it("throws when response is not ok", async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 500 });

    await expect(fetchProducts()).rejects.toThrow("Failed to fetch products");
  });
});

describe("fetchFilters", () => {
  const mockFilters = {
    categories: ["Electronics", "Clothing"],
    brands: ["Apple", "Nike"],
    priceRange: { min: 0, max: 1000 },
  };

  it("fetches filter options", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockFilters),
    });

    const result = await fetchFilters();

    expect(global.fetch).toHaveBeenCalledWith("/api/filters");
    expect(result).toEqual(mockFilters);
  });

  it("throws when response is not ok", async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 500 });

    await expect(fetchFilters()).rejects.toThrow("Failed to fetch filters");
  });
});
