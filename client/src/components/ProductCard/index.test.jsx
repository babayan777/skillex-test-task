import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductCard from "./index";

const mockProduct = {
  id: 1,
  name: "Test Product",
  category: "Electronics",
  brand: "TestBrand",
  price: 99.99,
  rating: 4.5,
  imageUrl: "https://example.com/image.jpg",
};

describe("ProductCard", () => {
  it("renders product name", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("Test Product")).toBeInTheDocument();
  });

  it("renders product category and brand", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("Electronics")).toBeInTheDocument();
    expect(screen.getByText("TestBrand")).toBeInTheDocument();
  });

  it("renders formatted price", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("$99.99")).toBeInTheDocument();
  });

  it("renders rating", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("4.5")).toBeInTheDocument();
  });

  it("formats price to two decimal places", () => {
    const product = { ...mockProduct, price: 10 };
    render(<ProductCard product={product} />);
    expect(screen.getByText("$10.00")).toBeInTheDocument();
  });
});
