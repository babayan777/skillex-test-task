import { useProducts } from "./hooks/useProducts";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";
import "./App.scss";

export default function App() {
  const {
    products,
    pagination,
    filterOptions,
    filters,
    updateFilter,
    clearFilters,
    page,
    setPage,
    loading,
  } = useProducts();

  return (
    <div className="app">
      <div className="app__body">
        <Filters
          filterOptions={filterOptions}
          filters={filters}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
        />

        <main className="app__main">
          <ProductList products={products} loading={loading} />
          <Pagination pagination={pagination} page={page} setPage={setPage} />
        </main>
      </div>
    </div>
  );
}
