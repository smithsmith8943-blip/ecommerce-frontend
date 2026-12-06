import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import { fetchRecommendations } from "../redux/thunks/recommendationThunks";

const subtitles = {
  "co-purchase": "Customers who bought similar items also bought these",
  category: "More from categories you've bought before",
  newest: "New arrivals picked for you",
};

const Recommendations = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { items, basedOn, loading, error } = useSelector(
    (state) => state.recommendations
  );

  useEffect(() => {
    if (token) dispatch(fetchRecommendations());
  }, [dispatch, token]);

  // Recommendations are personal, so only show them to logged-in users
  if (!token || error) return null;

  if (loading) {
    return <p className="text-muted">Loading recommendations...</p>;
  }

  if (items.length === 0) return null;

  return (
    <section className="mb-4">
      <h4>Recommended for you</h4>
      <p className="text-muted small">{subtitles[basedOn]}</p>
      <div className="row g-3">
        {items.map((product) => (
          <div key={product._id} className="col-12 col-sm-6 col-lg-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      <hr className="mt-4" />
    </section>
  );
};

export default Recommendations;