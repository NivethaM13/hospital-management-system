import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { toast } from "react-toastify";
import { FaHospital } from "react-icons/fa";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await API.post(
        "/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      toast.success(
        "Login Successful"
      );

      navigate("/dashboard");

    } catch (error) {
      console.log(error);

      if (error.response) {
        toast.error(
          error.response.data.message ||
          "Invalid Credentials"
        );
      } else if (error.request) {
        toast.error(
          "Server not responding"
        );
      } else {
        toast.error(
          error.message
        );
      }
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #0f172a, #1e3a8a)",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          width: "400px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <FaHospital
            size={50}
            style={{ color: "#2563eb" }}
          />

          <h2
            style={{
              marginTop: "10px",
              fontWeight: "bold",
            }}
          >
            MediCare Plus
          </h2>

          <p style={{ color: "#64748b" }}>
            Hospital Management System
          </p>
        </div>

        <div className="mt-4">
          <label>Email</label>

          <input
            type="email"
            className="form-control"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />
        </div>

        <div className="mt-3">
          <label>Password</label>

          <input
            type="password"
            className="form-control"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />
        </div>

        <button
          className="btn btn-primary w-100 mt-4"
          onClick={handleLogin}
        >
          Login
        </button>

        <div
          style={{
            textAlign: "center",
            marginTop: "15px",
          }}
        >
          <span>
            Don't have an account?
          </span>

          <Link
            to="/register"
            style={{
              marginLeft: "5px",
              textDecoration: "none",
            }}
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;