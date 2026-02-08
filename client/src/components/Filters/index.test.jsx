import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import Filters from "./index";

const mockFilterOptions = {
  categories: ["Electronics", "Clothing"],
  brands: ["Apple", "Nike"],
  priceRange: { min: 0, max: 1000 },
};

const defaultFilters = {
  category: "",
  brand: "",
  minPrice: "",
  maxPrice: "",
  minRating: "",
};

describe("Filters", () => {
  const defaultProps = {
    filterOptions: mockFilterOptions,
    filters: defaultFilters,
    updateFilter: jest.fn(),
    clearFilters: jest.fn(),
  };

  beforeEach(() => {
    defaultProps.updateFilter.mockClear();
    defaultProps.clearFilters.mockClear();
  });

  it("renders nothing when filterOptions is null", () => {
    const { container } = render(
      <Filters {...defaultProps} filterOptions={null} />,
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders the toggle button", () => {
    render(<Filters {...defaultProps} />);
    expect(screen.getByText("Show Filters")).toBeInTheDocument();
  });

  it("toggles filter visibility when toggle is clicked", async () => {
    const user = userEvent.setup();
    render(<Filters {...defaultProps} />);

    await user.click(screen.getByText("Show Filters"));
    expect(screen.getByText("Hide Filters")).toBeInTheDocument();

    await user.click(screen.getByText("Hide Filters"));
    expect(screen.getByText("Show Filters")).toBeInTheDocument();
  });

  it("renders category filter chips", () => {
    render(<Filters {...defaultProps} />);
    expect(screen.getByText("Electronics")).toBeInTheDocument();
    expect(screen.getByText("Clothing")).toBeInTheDocument();
  });

  it("renders brand filter chips", () => {
    render(<Filters {...defaultProps} />);
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Nike")).toBeInTheDocument();
  });

  it("renders price range inputs with placeholders", () => {
    render(<Filters {...defaultProps} />);
    expect(screen.getByPlaceholderText("Min ($0)")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Max ($1000)")).toBeInTheDocument();
  });

  it("renders rating filter chips", () => {
    render(<Filters {...defaultProps} />);
    expect(screen.getByText("4+")).toBeInTheDocument();
    expect(screen.getByText("3.5+")).toBeInTheDocument();
    expect(screen.getByText("3+")).toBeInTheDocument();
  });

  it("calls updateFilter when a category chip is clicked", async () => {
    const user = userEvent.setup();
    render(<Filters {...defaultProps} />);

    await user.click(screen.getByText("Electronics"));
    expect(defaultProps.updateFilter).toHaveBeenCalledWith(
      "category",
      "Electronics",
    );
  });

  it("deselects category when active category is clicked", async () => {
    const user = userEvent.setup();
    render(
      <Filters
        {...defaultProps}
        filters={{ ...defaultFilters, category: "Electronics" }}
      />,
    );

    await user.click(screen.getByText("Electronics"));
    expect(defaultProps.updateFilter).toHaveBeenCalledWith("category", "");
  });

  it("calls updateFilter when a brand chip is clicked", async () => {
    const user = userEvent.setup();
    render(<Filters {...defaultProps} />);

    await user.click(screen.getByText("Apple"));
    expect(defaultProps.updateFilter).toHaveBeenCalledWith("brand", "Apple");
  });

  it("calls updateFilter on price input change", async () => {
    const user = userEvent.setup();
    render(<Filters {...defaultProps} />);

    const minInput = screen.getByPlaceholderText("Min ($0)");
    await user.type(minInput, "5");
    expect(defaultProps.updateFilter).toHaveBeenCalledWith("minPrice", "5");
  });

  it("calls updateFilter on max price input change", async () => {
    const user = userEvent.setup();
    render(<Filters {...defaultProps} />);

    const maxInput = screen.getByPlaceholderText("Max ($1000)");
    await user.type(maxInput, "5");
    expect(defaultProps.updateFilter).toHaveBeenCalledWith("maxPrice", "5");
  });

  it("calls updateFilter when a rating chip is clicked", async () => {
    const user = userEvent.setup();
    render(<Filters {...defaultProps} />);

    await user.click(screen.getByText("4+"));
    expect(defaultProps.updateFilter).toHaveBeenCalledWith("minRating", "4");
  });

  it("deselects rating when active rating is clicked", async () => {
    const user = userEvent.setup();
    render(
      <Filters
        {...defaultProps}
        filters={{ ...defaultFilters, minRating: "4" }}
      />,
    );

    await user.click(screen.getByText("4+"));
    expect(defaultProps.updateFilter).toHaveBeenCalledWith("minRating", "");
  });

  it("does not show Clear all when no filters are active", () => {
    render(<Filters {...defaultProps} />);
    expect(screen.queryByText("Clear all")).not.toBeInTheDocument();
  });

  it("shows Clear all when filters are active", () => {
    render(
      <Filters
        {...defaultProps}
        filters={{ ...defaultFilters, category: "Electronics" }}
      />,
    );
    expect(screen.getByText("Clear all")).toBeInTheDocument();
  });

  it("calls clearFilters when Clear all is clicked", async () => {
    const user = userEvent.setup();
    render(
      <Filters
        {...defaultProps}
        filters={{ ...defaultFilters, category: "Electronics" }}
      />,
    );

    await user.click(screen.getByText("Clear all"));
    expect(defaultProps.clearFilters).toHaveBeenCalledTimes(1);
  });

  it("shows badge on toggle when filters are active", () => {
    const { container } = render(
      <Filters
        {...defaultProps}
        filters={{ ...defaultFilters, category: "Electronics" }}
      />,
    );
    expect(
      container.querySelector(".filters-toggle__badge"),
    ).toBeInTheDocument();
  });

  it("does not show badge when no filters are active", () => {
    const { container } = render(<Filters {...defaultProps} />);
    expect(
      container.querySelector(".filters-toggle__badge"),
    ).not.toBeInTheDocument();
  });

  it("applies active class to selected category chip", () => {
    render(
      <Filters
        {...defaultProps}
        filters={{ ...defaultFilters, category: "Electronics" }}
      />,
    );
    const chip = screen.getByText("Electronics");
    expect(chip.className).toContain("filters__chip--active");
  });

  it("applies active class to selected brand chip", () => {
    render(
      <Filters
        {...defaultProps}
        filters={{ ...defaultFilters, brand: "Apple" }}
      />,
    );
    const chip = screen.getByText("Apple");
    expect(chip.className).toContain("filters__chip--active");
  });
});
