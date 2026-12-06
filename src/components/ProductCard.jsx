import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { _id, name, price, category, description, stock } = product;
  const outOfStock = stock === 0;

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <span className="badge bg-secondary align-self-start mb-2">
          {category}
        </span>
        <h5 className="card-title">{name}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {description ? description.slice(0, 80) : ""}
          {description && description.length > 80 ? "..." : ""}
        </p>
        <h5>₹{price}</h5>
        <div className="d-flex gap-2">
          <Link
            to={`/products/${_id}`}
            className="btn btn-outline-primary btn-sm flex-fill"
          >
            Details
          </Link>
          <button
            className="btn btn-primary btn-sm flex-fill"
            disabled={outOfStock}
            onClick={() => dispatch(addToCart({ _id, name, price, category }))}
          >
            {outOfStock ? "Out of stock" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;