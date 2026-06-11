import { useDispatch } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty } from "../redux/slices/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="d-flex align-items-center border-bottom py-3 gap-3">
      <img
        src={item.image || "https://via.placeholder.com/80x80?text=N/A"}
        alt={item.name}
        style={{ width: "80px", height: "80px", objectFit: "cover" }}
        className="rounded"
      />
      <div className="flex-grow-1">
        <h6 className="mb-1">{item.name}</h6>
        <p className="mb-0 text-muted">${item.price}</p>
      </div>
      <div className="d-flex align-items-center gap-2">
        <button className="btn btn-outline-secondary btn-sm" onClick={() => dispatch(decreaseQty(item._id))}>
          -
        </button>
        <span>{item.quantity}</span>
        <button className="btn btn-outline-secondary btn-sm" onClick={() => dispatch(increaseQty(item._id))}>
          +
        </button>
      </div>
      <p className="mb-0 fw-bold">${(item.price * item.quantity).toFixed(2)}</p>
      <button className="btn btn-danger btn-sm" onClick={() => dispatch(removeFromCart(item._id))}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;
