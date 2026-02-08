import { renderHook, act, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { useProducts } from "./useProducts";
import { fetchProducts, fetchFilters } from "../api/products";
import { INITIAL_FILTERS, ITEMS_PER_PAGE } from "../constants/products";

jest.mock("../api/products");

const mockFilterOptions = {
  categories: ["Electronics", "Clothing"],
  brands: ["Apple", "Nike"],
  priceRange: { min: 0, max: 1000 },
};

const mockProductsResponse = {
  data: [
    { id: 1, name: "Product 1", price: 100, rating: 4.5 },
    { id: 2, name: "Product 2", price: 200, rating: 3.5 },
  ],
  pagination: { page: 1, limit: ITEMS_PER_PAGE, total: 2, totalPages: 1 },
};

beforeEach(() => {
  fetchFilters.mockResolvedValue(mockFilterOptions);
  fetchProducts.mockResolvedValue(mockProductsResponse);
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("useProducts", () => {
  it("returns initial state", async () => {
    const { result } = renderHook(() => useProducts());

    expect(result.current.filters).toEqual(INITIAL_FILTERS);
    expect(result.current.page).toBe(1);
    expect(result.current.loading).toBe(true);
    expect(result.current.products).toEqual([]);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  it("fetches filter options on mount", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.filterOptions).toEqual(mockFilterOptions);
    });

    expect(fetchFilters).toHaveBeenCalledTimes(1);
  });

  it("fetches products on mount", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(fetchProducts).toHaveBeenCalledWith({
      page: 1,
      limit: ITEMS_PER_PAGE,
    });
    expect(result.current.products).toEqual(mockProductsResponse.data);
    expect(result.current.pagination).toEqual(mockProductsResponse.pagination);
  });

  it("updateFilter updates a filter and resets page to 1", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.updateFilter("category", "Electronics");
    });

    expect(result.current.filters.category).toBe("Electronics");
    expect(result.current.page).toBe(1);
    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  it("clearFilters resets all filters and page", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.updateFilter("category", "Electronics");
    });

    act(() => {
      result.current.clearFilters();
    });

    expect(result.current.filters).toEqual(INITIAL_FILTERS);
    expect(result.current.page).toBe(1);
    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  it("setPage changes page and sets loading", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setPage(2);
    });

    expect(result.current.page).toBe(2);
    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  it("passes filter values in the fetch call when filters are set", async () => {
    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    fetchProducts.mockClear();

    act(() => {
      result.current.updateFilter("category", "Electronics");
    });

    await waitFor(() => {
      expect(fetchProducts).toHaveBeenCalledWith(
        expect.objectContaining({
          page: 1,
          limit: ITEMS_PER_PAGE,
          category: "Electronics",
        }),
      );
    });
  });

  it("handles fetchFilters error gracefully", async () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    fetchFilters.mockRejectedValueOnce(new Error("Network error"));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });

    expect(result.current.filterOptions).toBeNull();
    consoleSpy.mockRestore();
  });

  it("handles fetchProducts error gracefully", async () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    fetchProducts.mockRejectedValueOnce(new Error("Network error"));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toEqual([]);
    consoleSpy.mockRestore();
  });
});
