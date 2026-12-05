import { useDispatch } from "react-redux";
import { removeFromCart, updateQty } from "../redux/slices/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <tr>
      <td>{item.name}</td>
      <td>₹{item.price}</td>
      <td style={{ width: 110 }}>
        <input
          type="number"
          min="1"
          className="form-control form-control-sm"
          value={item.qty}
          onChange={(e) =>
            dispatch(updateQty({ id: item._id, qty: Number(e.target.value) || 1 }))
          }
        />
      </td>
      <td>₹{item.price * item.qty}</td>
      <td>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => dispatch(removeFromCart(item._id))}
        >
          Remove
        </button>
      </td>
    </tr>
  );
};

export default CartItem;