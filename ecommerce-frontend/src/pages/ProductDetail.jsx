import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../redux/thunks/productThunks";
import { addToCart } from "../redux/slices/cartSlice";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [id]);

  if (loading) return <div className="container mt-5"><p>Loading...</p></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;
  if (!selected) return null;

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-5">
          <img
            src={selected.image || "https://via.placeholder.com/400x400?text=No+Image"}
            alt={selected.name}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-7">
          <h2>{selected.name}</h2>
          <p className="text-muted">{selected.category}</p>
          <p>{selected.description}</p>
          <h4 className="text-dark">${selected.price}</h4>
          <p>Stock: {selected.stock > 0 ? selected.stock : "Out of stock"}</p>
          <p>Rating: {selected.rating} / 5</p>
          <button
            className="btn btn-dark mt-3"
            onClick={() => dispatch(addToCart(selected))}
            disabled={selected.stock === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
