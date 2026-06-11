import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyOrders } from "../redux/thunks/orderThunks";

function Orders() {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, []);

  if (loading) return <div className="container mt-5"><p>Loading orders...</p></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Orders</h2>

      {orders.length === 0 && <p>You have no orders yet.</p>}

      {orders.map((order) => (
        <div className="card mb-4" key={order._id}>
          <div className="card-header d-flex justify-content-between">
            <span>Order ID: {order._id}</span>
            <span className="badge bg-secondary">{order.status}</span>
          </div>
          <div className="card-body">
            <p><strong>Shipping Address:</strong> {order.shippingAddress}</p>
            <p><strong>Total:</strong> ${order.totalPrice}</p>
            <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
            <h6>Items:</h6>
            <ul className="list-unstyled">
              {order.items.map((item, index) => (
                <li key={index}>
                  {item.name} x {item.quantity} — ${item.price}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
