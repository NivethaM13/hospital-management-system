import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

import { toast } from "react-toastify";
import { FaHospital } from "react-icons/fa";

function Register() {
const navigate = useNavigate();

const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [role, setRole] = useState("patient");

const handleRegister = async () => {
try {
await API.post("/register", {
full_name: fullName,
email,
password,
role,
});


  toast.success("Registration Successful");

  navigate("/");
} catch (error) {
  console.log(error);

  if (error.response) {
    toast.error(
      JSON.stringify(error.response.data)
    );
  } else {
    toast.error("Registration Failed");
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
width: "450px",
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
        Create New Account
      </p>
    </div>

    <div className="mt-3">
      <label>Full Name</label>

      <input
        type="text"
        className="form-control"
        placeholder="Enter Full Name"
        value={fullName}
        onChange={(e) =>
          setFullName(e.target.value)
        }
      />
    </div>

    <div className="mt-3">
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

    <div className="mt-3">
      <label>Role</label>

      <select
        className="form-control"
        value={role}
        onChange={(e) =>
          setRole(e.target.value)
        }
      >
        <option value="patient">
          Patient
        </option>

        <option value="doctor">
          Doctor
        </option>

        <option value="receptionist">
          Receptionist
        </option>

        <option value="admin">
          Admin
        </option>
      </select>
    </div>

    <button
      className="btn btn-primary w-100 mt-4"
      onClick={handleRegister}
    >
      Register
    </button>

    <div
      style={{
        textAlign: "center",
        marginTop: "15px",
      }}
    >
      <span>
        Already have an account?
      </span>

      <Link
        to="/"
        style={{
          marginLeft: "5px",
          textDecoration: "none",
        }}
      >
        Login
      </Link>
    </div>
  </div>
</div>


);
}

export default Register;
