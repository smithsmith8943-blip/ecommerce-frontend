import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchMyOrders } from "../redux/thunks/orderThunks";

const statusClass = {
  pending: "bg-warning text-dark",
  shipped: "bg-info text-dark",
  delivered: "bg-success",
};

const Orders = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">My Orders</h2>

      {error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{error}</span>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => dispatch(fetchMyOrders())}
          >
            Retry
          </button>
        </div>
      )}

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border" role="status"></div>
        </div>
      )}

      {!loading && !error && list.length === 0 && (
        <div className="text-center my-5">
          <p className="text-muted">You haven't placed any orders yet.</p>
          <Link to="/" className="btn btn-primary">
            Browse products
          </Link>
        </div>
      )}

      {!loading &&
        list.map((order) => (
          <div key={order._id} className="card mb-3 shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center">
              <span>
                Order #{order._id.slice(-6)}
                {order.createdAt &&
                  ` · ${new Date(order.createdAt).toLocaleDateString()}`}
              </span>
              <span className={`badge ${statusClass[order.status] || "bg-secondary"}`}>
                {order.status}
              </span>
            </div>
            <ul className="list-group list-group-flush">
              {order.items.map((item, i) => (
                <li
                  key={item._id || i}
                  className="list-group-item d-flex justify-content-between"
                >
                  <span>
                    {item.product?.name || "Product no longer available"} ×{" "}
                    {item.quantity}
                  </span>
                  {item.product && (
                    <span>₹{item.product.price * item.quantity}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="card-footer text-end fw-bold">
              Total: ₹{order.totalPrice}
            </div>
          </div>
        ))}
    </div>
  );
};

export default Orders;