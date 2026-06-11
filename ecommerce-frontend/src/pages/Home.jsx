import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/thunks/productThunks";
import ProductCard from "../components/ProductCard";
import axiosInstance from "../api/axiosInstance";

function Home() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts({ search, category, sort }));
  }, [search, category, sort]);

  useEffect(() => {
    if (user) {
      axiosInstance
        .get("/analytics/recommendations")
        .then((res) => setRecommendations(res.data))
        .catch(() => {});
    }
  }, [user]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Products</h2>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Books">Books</option>
            <option value="Home">Home</option>
            <option value="Sports">Sports</option>
          </select>
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {loading && <p>Loading products...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && items.length === 0 && <p>No products found.</p>}

      <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
        {items.map((product) => (
          <div className="col" key={product._id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {user && recommendations.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-3">Recommended For You</h4>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {recommendations.map((product) => (
              <div className="col" key={product._id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
