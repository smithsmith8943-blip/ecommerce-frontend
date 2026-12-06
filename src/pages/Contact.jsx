import { useState } from "react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (v) => {
  const errors = {};
  if (!v.name.trim()) errors.name = "Name is required";
  else if (v.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters";

  if (!v.email.trim()) errors.email = "Email is required";
  else if (!emailRegex.test(v.email)) errors.email = "Enter a valid email address";

  if (!v.message.trim()) errors.message = "Message is required";
  else if (v.message.trim().length < 10)
    errors.message = "Message must be at least 10 characters";

  return errors;
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="container" style={{ maxWidth: 560 }}>
      <h2 className="mt-4 mb-3">Contact Us</h2>
      {submitted && (
        <div className="alert alert-success">
          Thanks! Your message has been sent. We'll get back to you soon.
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <input
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
          />
          <div className="invalid-feedback">{errors.name}</div>
        </div>
        <div className="mb-3">
          <input
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            name="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
          />
          <div className="invalid-feedback">{errors.email}</div>
        </div>
        <div className="mb-3">
          <textarea
            className={`form-control ${errors.message ? "is-invalid" : ""}`}
            name="message"
            rows="5"
            placeholder="Your message"
            value={form.message}
            onChange={handleChange}
          />
          <div className="invalid-feedback">{errors.message}</div>
        </div>
        <button className="btn btn-primary w-100">Send message</button>
      </form>
    </div>
  );
};

export default Contact;