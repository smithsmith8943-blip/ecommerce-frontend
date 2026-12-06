import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { clearCart } from "../redux/slices/cartSlice";
import { clearOrderStatus } from "../redux/slices/orderSlice";
import { placeOrder } from "../redux/thunks/orderThunks";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const { token } = useSelector((state) => state.auth);
  const { placing, placeError } = useSelector((state) => state.orders);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  useEffect(() => {
    dispatch(clearOrderStatus());
  }, [dispatch]);

  const handleCheckout = async () => {
    if (!token) return navigate("/login");
    const result = await dispatch(placeOrder(items));
    if (placeOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      navigate("/orders");
    }
  };

  if (items.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h3>Your cart is empty</h3>
        <Link to="/" className="btn btn-primary mt-3">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Your Cart</h2>
      {placeError && <div className="alert alert-danger">{placeError}</div>}
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </tbody>
        </table>
      </div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <button
          className="btn btn-outline-secondary"
          onClick={() => dispatch(clearCart())}
        >
          Clear cart
        </button>
        <div className="d-flex align-items-center gap-3">
          <h4 className="mb-0">Total: ₹{total}</h4>
          <button
            className="btn btn-success"
            onClick={handleCheckout}
            disabled={placing}
          >
            {placing ? "Placing order..." : token ? "Checkout" : "Login to checkout"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;