import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import Recommendations from "../components/Recommendations";
import { fetchProducts, fetchCategories } from "../redux/thunks/productThunks";

const emptyFilters = {
  search: "",
  category: "",
  sort: "newest",
  minPrice: "",
  maxPrice: "",
};

const Home = () => {
  const dispatch = useDispatch();
  const { items, total, pages, categories, loading, error } = useSelector(
    (state) => state.products
  );
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Wait 400ms after the last change so we don't call the API on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchProducts({ ...filters, page, limit: 8 }));
    }, 400);
    return () => clearTimeout(timer);
  }, [dispatch, filters, page]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(1);
  };

  const handleReset = () => {
    setFilters(emptyFilters);
    setPage(1);
  };

  return (
    <div className="container mt-4">
      <Recommendations />

      <h2 className="mb-3">Products</h2>

      <div className="row g-2 mb-4">
        <div className="col-12 col-md-4">
          <input
            className="form-control"
            name="search"
            placeholder="Search products..."
            value={filters.search}
            onChange={handleChange}
          />
        </div>
        <div className="col-6 col-md-2">
          <select
            className="form-select"
            name="category"
            value={filters.category}
            onChange={handleChange}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="col-6 col-md-2">
          <select
            className="form-select"
            name="sort"
            value={filters.sort}
            onChange={handleChange}
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </div>
        <div className="col-4 col-md-1">
          <input
            className="form-control"
            type="number"
            min="0"
            name="minPrice"
            placeholder="Min"
            value={filters.minPrice}
            onChange={handleChange}
          />
        </div>
        <div className="col-4 col-md-1">
          <input
            className="form-control"
            type="number"
            min="0"
            name="maxPrice"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={handleChange}
          />
        </div>
        <div className="col-4 col-md-2">
          <button className="btn btn-outline-secondary w-100" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{error}</span>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => dispatch(fetchProducts({ ...filters, page, limit: 8 }))}
          >
            Retry
          </button>
        </div>
      )}

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border" role="status"></div>
          <p className="mt-2 text-muted">
            Loading products... the server may take up to a minute to wake up.
          </p>
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <p className="text-center text-muted my-5">No products found.</p>
      )}

      {!loading && items.length > 0 && (
        <>
          <p className="text-muted">{total} product(s) found</p>
          <div className="row g-3">
            {items.map((product) => (
              <div key={product._id} className="col-12 col-sm-6 col-lg-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </>
      )}

      {pages > 1 && (
        <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
          <button
            className="btn btn-outline-secondary btn-sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button
            className="btn btn-outline-secondary btn-sm"
            disabled={page >= pages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;