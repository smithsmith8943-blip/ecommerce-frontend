import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../redux/thunks/authThunks";
import { clearError } from "../redux/slices/authSlice";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [formError, setFormError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      return setFormError("Password must be at least 6 characters");
    }
    if (form.password !== form.confirm) {
      return setFormError("Passwords do not match");
    }
    setFormError("");

    const result = await dispatch(
      registerUser({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      })
    );
    if (registerUser.fulfilled.match(result)) navigate("/");
  };

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h2 className="mt-5 mb-3">Register</h2>
      {(formError || error) && (
        <div className="alert alert-danger">{formError || error}</div>
      )}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-3" name="name" placeholder="Name"
          value={form.name} onChange={handleChange} required />
        <input className="form-control mb-3" type="email" name="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />
        <input className="form-control mb-3" type="password" name="password" placeholder="Password"
          value={form.password} onChange={handleChange} required />
        <input className="form-control mb-3" type="password" name="confirm" placeholder="Confirm password"
          value={form.confirm} onChange={handleChange} required />
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <p className="mt-3">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Register;