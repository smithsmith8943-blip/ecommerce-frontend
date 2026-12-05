import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { clearCart } from "../redux/slices/cartSlice";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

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
      <div className="d-flex justify-content-between align-items-center">
        <button
          className="btn btn-outline-secondary"
          onClick={() => dispatch(clearCart())}
        >
          Clear cart
        </button>
        <h4 className="mb-0">Total: ₹{total}</h4>
      </div>
    </div>
  );
};

export default Cart;