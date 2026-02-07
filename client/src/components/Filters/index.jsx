import { useState } from "react";
import "./index.scss";

export default function Filters({
  filterOptions,
  filters,
  updateFilter,
  clearFilters,
}) {
  const [open, setOpen] = useState(false);

  if (!filterOptions) return null;

  const hasActiveFilters = Object.values(filters).some(
    (filter) => filter !== "",
  );

  return (
    <>
      <button className="filters-toggle" onClick={() => setOpen(!open)}>
        {open ? "Hide Filters" : "Show Filters"}
        {hasActiveFilters && <span className="filters-toggle__badge" />}
      </button>

      <aside className={`filters${open ? " filters--open" : ""}`}>
        <div className="filters__header">
          <h2 className="filters__title">Filters</h2>
          {hasActiveFilters && (
            <button className="filters__clear" onClick={clearFilters}>
              Clear all
            </button>
          )}
        </div>

        <div className="filters__group">
          <h3 className="filters__label">Category</h3>
          <div className="filters__options">
            {filterOptions.categories.map((category) => (
              <button
                key={category}
                className={`filters__chip${filters.category === category ? " filters__chip--active" : ""}`}
                onClick={() =>
                  updateFilter(
                    "category",
                    filters.category === category ? "" : category,
                  )
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="filters__group">
          <h3 className="filters__label">Brand</h3>
          <div className="filters__options">
            {filterOptions.brands.map((brand) => (
              <button
                key={brand}
                className={`filters__chip${filters.brand === brand ? " filters__chip--active" : ""}`}
                onClick={() =>
                  updateFilter("brand", filters.brand === brand ? "" : brand)
                }
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div className="filters__group">
          <h3 className="filters__label">Price Range</h3>
          <div className="filters__price-inputs">
            <input
              type="number"
              placeholder={`Min ($${filterOptions.priceRange.min})`}
              value={filters.minPrice}
              onChange={(e) => updateFilter("minPrice", e.target.value)}
              min={filterOptions.priceRange.min}
              max={filterOptions.priceRange.max}
            />
            <span className="filters__price-separator">—</span>
            <input
              type="number"
              placeholder={`Max ($${filterOptions.priceRange.max})`}
              value={filters.maxPrice}
              onChange={(e) => updateFilter("maxPrice", e.target.value)}
              min={filterOptions.priceRange.min}
              max={filterOptions.priceRange.max}
            />
          </div>
        </div>

        <div className="filters__group">
          <h3 className="filters__label">Minimum Rating</h3>
          <div className="filters__rating-options">
            {[4, 3.5, 3].map((rating) => (
              <button
                key={rating}
                className={`filters__chip${filters.minRating === String(rating) ? " filters__chip--active" : ""}`}
                onClick={() =>
                  updateFilter(
                    "minRating",
                    filters.minRating === String(rating) ? "" : String(rating),
                  )
                }
              >
                {rating}+
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
