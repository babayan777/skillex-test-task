import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import Pagination from "./index";

describe("Pagination", () => {
  const defaultProps = {
    pagination: { totalPages: 5, total: 30 },
    page: 1,
    setPage: jest.fn(),
  };

  beforeEach(() => {
    defaultProps.setPage.mockClear();
  });

  it("renders nothing when totalPages is 1 or less", () => {
    const { container } = render(
      <Pagination
        pagination={{ totalPages: 1, total: 5 }}
        page={1}
        setPage={jest.fn()}
      />,
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders Prev and Next buttons", () => {
    render(<Pagination {...defaultProps} />);
    expect(screen.getByText("Prev")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
  });

  it("renders all page number buttons", () => {
    render(<Pagination {...defaultProps} />);
    for (let i = 1; i <= 5; i++) {
      expect(screen.getByText(String(i))).toBeInTheDocument();
    }
  });

  it("disables Prev button on first page", () => {
    render(<Pagination {...defaultProps} page={1} />);
    expect(screen.getByText("Prev")).toBeDisabled();
  });

  it("disables Next button on last page", () => {
    render(<Pagination {...defaultProps} page={5} />);
    expect(screen.getByText("Next")).toBeDisabled();
  });

  it("enables both buttons on middle page", () => {
    render(<Pagination {...defaultProps} page={3} />);
    expect(screen.getByText("Prev")).not.toBeDisabled();
    expect(screen.getByText("Next")).not.toBeDisabled();
  });

  it("calls setPage with previous page when Prev is clicked", async () => {
    const user = userEvent.setup();
    render(<Pagination {...defaultProps} page={3} />);

    await user.click(screen.getByText("Prev"));
    expect(defaultProps.setPage).toHaveBeenCalledWith(2);
  });

  it("calls setPage with next page when Next is clicked", async () => {
    const user = userEvent.setup();
    render(<Pagination {...defaultProps} page={3} />);

    await user.click(screen.getByText("Next"));
    expect(defaultProps.setPage).toHaveBeenCalledWith(4);
  });

  it("calls setPage when a page number is clicked", async () => {
    const user = userEvent.setup();
    render(<Pagination {...defaultProps} page={1} />);

    await user.click(screen.getByText("3"));
    expect(defaultProps.setPage).toHaveBeenCalledWith(3);
  });

  it("applies active class to current page", () => {
    render(<Pagination {...defaultProps} page={2} />);
    const pageBtn = screen.getByText("2");
    expect(pageBtn.className).toContain("pagination__page--active");
  });

  it("displays total product count", () => {
    render(<Pagination {...defaultProps} />);
    expect(screen.getByText("30 products found")).toBeInTheDocument();
  });

  it("uses singular 'product' when total is 1", () => {
    render(
      <Pagination
        pagination={{ totalPages: 2, total: 1 }}
        page={1}
        setPage={jest.fn()}
      />,
    );
    expect(screen.getByText("1 product found")).toBeInTheDocument();
  });
});
