import { useState, useEffect, useCallback } from "react";
import { fetchProducts, fetchFilters } from "../api/products";
import { INITIAL_FILTERS, ITEMS_PER_PAGE } from "../constants/products";

export function useProducts() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: ITEMS_PER_PAGE,
    total: 0,
    totalPages: 0,
  });
  const [filterOptions, setFilterOptions] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFilters()
      .then((data) => setFilterOptions(data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const params = { page, limit: ITEMS_PER_PAGE };

    for (const key of [
      "category",
      "brand",
      "minPrice",
      "maxPrice",
      "minRating",
    ]) {
      if (filters[key]) params[key] = filters[key];
    }

    fetchProducts(params)
      .then((res) => {
        setProducts(res.data);
        setPagination(res.pagination);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters, page]);

  const updateFilter = useCallback((key, value) => {
    setLoading(true);
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setLoading(true);
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  const goToPage = useCallback((page) => {
    setLoading(true);
    setPage(page);
  }, []);

  return {
    products,
    pagination,
    filterOptions,
    filters,
    updateFilter,
    clearFilters,
    page,
    setPage: goToPage,
    loading,
  };
}
