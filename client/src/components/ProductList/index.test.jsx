import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductList from "./index";

const mockProducts = [
  {
    id: 1,
    name: "Product 1",
    category: "Electronics",
    brand: "Brand A",
    price: 99.99,
    rating: 4.5,
    imageUrl: "https://example.com/1.jpg",
  },
  {
    id: 2,
    name: "Product 2",
    category: "Clothing",
    brand: "Brand B",
    price: 49.99,
    rating: 3.5,
    imageUrl: "https://example.com/2.jpg",
  },
];

describe("ProductList", () => {
  it("renders loading skeletons when loading is true", () => {
    const { container } = render(
      <ProductList products={[]} loading={true} />,
    );
    const skeletons = container.querySelectorAll(".product-list__skeleton");
    expect(skeletons).toHaveLength(6);
  });

  it("renders empty message when no products and not loading", () => {
    render(<ProductList products={[]} loading={false} />);
    expect(
      screen.getByText("No products found matching your filters."),
    ).toBeInTheDocument();
  });

  it("renders product cards when products are provided", () => {
    render(<ProductList products={mockProducts} loading={false} />);
    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("Product 2")).toBeInTheDocument();
  });

  it("renders the correct number of product cards", () => {
    render(<ProductList products={mockProducts} loading={false} />);
    const prices = screen.getAllByText(/^\$/);
    expect(prices).toHaveLength(2);
  });

  it("does not render products when loading", () => {
    render(<ProductList products={mockProducts} loading={true} />);
    expect(screen.queryByText("Product 1")).not.toBeInTheDocument();
  });
});
