import React, { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || result.error || "Registration failed. Please check your details.");
      }

      setMessage(result.message || "Registration successful. You can now sign in.");
      setFormData({
        username: "",
        first_name: "",
        last_name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setMessage(error.message || "Unable to register. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px 16px",
    background: "#f3f6fb",
    fontFamily: "Arial, Helvetica, sans-serif",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "480px",
    padding: "36px",
    background: "#ffffff",
    borderRadius: "14px",
    boxShadow: "0 10px 35px rgba(16, 36, 58, 0.12)",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    marginTop: "7px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    fontSize: "15px",
    boxSizing: "border-box",
  };

  const fieldStyle = { display: "block", marginBottom: "17px", color: "#243447", fontWeight: 600 };

  return (
    <main style={pageStyle}>
      <section style={cardStyle} aria-labelledby="register-heading">
        <h1 id="register-heading" style={{ margin: "0 0 8px", color: "#10243a", fontSize: "30px" }}>
          Sign-up
        </h1>
        <p style={{ margin: "0 0 25px", color: "#64748b" }}>
          Create your account to get started.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={fieldStyle} htmlFor="username">
            Username
            <input style={inputStyle} id="username" name="username" type="text"
              value={formData.username} onChange={handleChange} autoComplete="username" required />
          </label>

          <label style={fieldStyle} htmlFor="first_name">
            First Name
            <input style={inputStyle} id="first_name" name="first_name" type="text"
              value={formData.first_name} onChange={handleChange} autoComplete="given-name" required />
          </label>

          <label style={fieldStyle} htmlFor="last_name">
            Last Name
            <input style={inputStyle} id="last_name" name="last_name" type="text"
              value={formData.last_name} onChange={handleChange} autoComplete="family-name" required />
          </label>

          <label style={fieldStyle} htmlFor="email">
            Email
            <input style={inputStyle} id="email" name="email" type="email"
              value={formData.email} onChange={handleChange} autoComplete="email" required />
          </label>

          <label style={fieldStyle} htmlFor="password">
            Password
            <input style={inputStyle} id="password" name="password" type="password"
              value={formData.password} onChange={handleChange} autoComplete="new-password"
              minLength="8" required />
          </label>

          <button type="submit" disabled={isSubmitting} style={{
            width: "100%", padding: "13px", border: 0, borderRadius: "7px",
            background: isSubmitting ? "#7895b2" : "#1769aa", color: "#fff",
            fontSize: "16px", fontWeight: 700, cursor: isSubmitting ? "wait" : "pointer"
          }}>
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>

        {message && (
          <p role="status" aria-live="polite" style={{ marginTop: "18px", color: "#243447" }}>
            {message}
          </p>
        )}
      </section>
    </main>
  );
};

export default Register;
