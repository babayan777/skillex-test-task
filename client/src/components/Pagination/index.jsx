import "./index.scss";

export default function Pagination({ pagination, page, setPage }) {
  const { totalPages, total } = pagination;

  if (totalPages <= 1) return null;

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav className="pagination">
      <button
        className="pagination__btn"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <div className="pagination__pages">
        {pages.map((p) => (
          <button
            key={p}
            className={`pagination__page${p === page ? " pagination__page--active" : ""}`}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        className="pagination__btn"
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>

      <span className="pagination__info">
        {total} product{total !== 1 ? "s" : ""} found
      </span>
    </nav>
  );
}
