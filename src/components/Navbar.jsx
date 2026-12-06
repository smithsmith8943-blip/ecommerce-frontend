import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.qty, 0)
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const close = () => setOpen(false);

  const handleLogout = () => {
    dispatch(logout());
    close();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active fw-bold" : "");

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={close}>
          ShopEasy
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className={linkClass} to="/" end onClick={close}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/cart" onClick={close}>
                Cart ({cartCount})
              </NavLink>
            </li>
            {user && (
              <li className="nav-item">
                <NavLink className={linkClass} to="/orders" onClick={close}>
                  Orders
                </NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink className={linkClass} to="/contact" onClick={close}>
                Contact
              </NavLink>
            </li>
          </ul>

          <ul className="navbar-nav ms-auto align-items-md-center">
            {user ? (
              <>
                <li className="nav-item">
                  <span className="navbar-text me-md-3">Hi, {user.name}</span>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-outline-light btn-sm"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className={linkClass} to="/login" onClick={close}>
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} to="/register" onClick={close}>
                    Register
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;