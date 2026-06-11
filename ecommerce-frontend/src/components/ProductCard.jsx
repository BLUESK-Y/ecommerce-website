import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image || "https://via.placeholder.com/300x200?text=No+Image"}
        className="card-img-top"
        alt={product.name}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="text-muted">{product.category}</p>
        <p className="card-text fw-bold">${product.price}</p>
        <div className="mt-auto d-flex gap-2">
          <Link to={`/product/${product._id}`} className="btn btn-outline-dark btn-sm">
            View Details
          </Link>
          <button
            className="btn btn-dark btn-sm"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
