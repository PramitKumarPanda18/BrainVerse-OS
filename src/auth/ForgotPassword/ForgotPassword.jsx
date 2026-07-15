import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {

    event.preventDefault();

    console.log(email);

    alert("Password reset link sent successfully!");

    navigate("/login");

  };

  return (

    <div className="forgot-password">

      <div className="forgot-password-card">

        <h1>Forgot Password</h1>

        <p>
          Enter your registered email address to receive
          a password reset link.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <button type="submit">
            Send Reset Link
          </button>

        </form>

        <div className="forgot-password-links">

          <Link to="/login">
            Back to Login
          </Link>

        </div>

      </div>

    </div>

  );

}

export default ForgotPassword;