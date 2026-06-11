import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { clearCart } from "../redux/slices/cartSlice";
import { placeOrder } from "../redux/thunks/orderThunks";
import { resetOrderSuccess } from "../redux/slices/orderSlice";
import { useEffect, useState } from "react";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const { loading, success, error } = useSelector((state) => state.orders);
  const [address, setAddress] = useState("");

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!address) {
      alert("Please enter a shipping address");
      return;
    }
    const orderData = {
      items: items.map((item) => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalPrice: parseFloat(totalPrice.toFixed(2)),
      shippingAddress: address,
    };
    dispatch(placeOrder(orderData));
  };

  useEffect(() => {
    if (success) {
      dispatch(clearCart());
      dispatch(resetOrderSuccess());
      navigate("/orders");
    }
  }, [success]);

  if (items.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h4>Your cart is empty</h4>
        <button className="btn btn-dark mt-3" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Shopping Cart</h2>

      {items.map((item) => (
        <CartItem key={item._id} item={item} />
      ))}

      <div className="mt-4 text-end">
        <h5>Total: ${totalPrice.toFixed(2)}</h5>
      </div>

      <div className="mt-3" style={{ maxWidth: "400px" }}>
        <label className="form-label">Shipping Address</label>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter your address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        {error && <div className="alert alert-danger">{error}</div>}
        <button className="btn btn-dark w-100" onClick={handleCheckout} disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}

export default Cart;
