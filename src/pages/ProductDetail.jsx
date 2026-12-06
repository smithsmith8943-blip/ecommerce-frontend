import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchProductById } from "../redux/thunks/productThunks";
import { clearSelected } from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected: product, detailLoading, detailError } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => {
      dispatch(clearSelected());
    };
  }, [dispatch, id]);

  if (detailLoading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border" role="status"></div>
      </div>
    );
  }

  if (detailError) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{detailError}</div>
        <Link to="/" className="btn btn-primary">
          Back to products
        </Link>
      </div>
    );
  }

  if (!product) return null;

  const outOfStock = product.stock === 0;

  return (
    <div className="container mt-4" style={{ maxWidth: 720 }}>
      <Link to="/" className="btn btn-link px-0">
        ← Back to products
      </Link>
      <span className="badge bg-secondary ms-2">{product.category}</span>
      <h2 className="mt-2">{product.name}</h2>
      <h3 className="text-primary">₹{product.price}</h3>
      <p>{product.description}</p>
      <p className={outOfStock ? "text-danger" : "text-success"}>
        {outOfStock ? "Out of stock" : `In stock${product.stock ? `: ${product.stock}` : ""}`}
      </p>
      <button
        className="btn btn-primary"
        disabled={outOfStock}
        onClick={() =>
          dispatch(
            addToCart({
              _id: product._id,
              name: product.name,
              price: product.price,
              category: product.category,
            })
          )
        }
      >
        Add to cart
      </button>
    </div>
  );
};

export default ProductDetail;