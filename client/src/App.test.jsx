import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
import { fetchProducts, fetchFilters } from "./api/products";

jest.mock("./api/products");

const mockFilterOptions = {
  categories: ["Electronics", "Clothing"],
  brands: ["Apple", "Nike"],
  priceRange: { min: 0, max: 1000 },
};

const mockProductsResponse = {
  data: [
    {
      id: 1,
      name: "Test Product",
      category: "Electronics",
      brand: "Apple",
      price: 999.99,
      rating: 4.5,
      imageUrl: "https://example.com/img.jpg",
    },
  ],
  pagination: { page: 1, limit: 6, total: 1, totalPages: 1 },
};

beforeEach(() => {
  fetchFilters.mockResolvedValue(mockFilterOptions);
  fetchProducts.mockResolvedValue(mockProductsResponse);
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("App", () => {
  it("renders loading state initially", () => {
    const { container } = render(<App />);
    const skeletons = container.querySelectorAll(".product-list__skeleton");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it("renders products after loading", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Test Product")).toBeInTheDocument();
    });
  });

  it("renders filter options after loading", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Test Product")).toBeInTheDocument();
    });

    expect(screen.getByText("Show Filters")).toBeInTheDocument();
  });

  it("renders the filter toggle button", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Show Filters")).toBeInTheDocument();
    });
  });

  it("does not render pagination when totalPages <= 1", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Test Product")).toBeInTheDocument();
    });

    expect(screen.queryByText("Prev")).not.toBeInTheDocument();
  });

  it("renders pagination when totalPages > 1", async () => {
    fetchProducts.mockResolvedValue({
      data: mockProductsResponse.data,
      pagination: { page: 1, limit: 6, total: 12, totalPages: 2 },
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Prev")).toBeInTheDocument();
    });
  });
});
