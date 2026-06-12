import { Link } from "react-router-dom";


import {
  FaHome,
  FaHospitalUser,
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaRobot,
  FaSignOutAlt,
  FaBuilding,
  FaFileMedical,
  FaPrescriptionBottleAlt,
  FaFlask,
  FaShieldAlt,
  FaBell,
  FaStar,
  FaPhone,
  FaClock,
  FaClipboardList,
  FaVideo,
  FaChartBar,
  FaChartLine,
  FaProcedures,
  FaNotesMedical,
  FaAmbulance,
  FaCommentDots
} from "react-icons/fa";


function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const role = user?.role || "";

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 10px",
    borderRadius: "8px",
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
        overflowY: "auto",
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>
        MediCare Plus
      </h2>

      <p style={{ color: "#94a3b8" }}>
        {user?.full_name}
      </p>

     <p style={{ color: "#22c55e" }}>
  {role.toUpperCase()}
</p>

<div className="mb-3">
  <button
    className="btn btn-outline-light btn-sm me-2"
    onClick={() => window.history.back()}
  >
    ← Back
  </button>

  <button
    className="btn btn-success btn-sm"
    onClick={() =>
      (window.location.href = "/dashboard")
    }
  >
    🏠 Home
  </button>
</div>

<hr />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "20px",
        }}
      >
        <Link to="/dashboard" style={linkStyle}>
          <FaHome />
          Dashboard
        </Link>

        <Link to="/patients" style={linkStyle}>
          <FaUserInjured />
          Patients
        </Link>

        <Link to="/departments" style={linkStyle}>
          <FaBuilding />
          Departments
        </Link>

        <Link to="/medical-records" style={linkStyle}>
          <FaFileMedical />
          Medical Records
        </Link>

        <Link to="/prescriptions" style={linkStyle}>
          <FaPrescriptionBottleAlt />
          Prescriptions
        </Link>

        <Link to="/lab-tests" style={linkStyle}>
          <FaFlask />
          Lab Tests
        </Link>

        <Link to="/insurance" style={linkStyle}>
          <FaShieldAlt />
          Insurance
        </Link>

        <Link to="/notifications" style={linkStyle}>
          <FaBell />
          Notifications
        </Link>

        <Link to="/reviews" style={linkStyle}>
          <FaStar />
          Reviews
        </Link>

        <Link to="/emergency-contacts" style={linkStyle}>
          <FaPhone />
          Emergency Contacts
        </Link>

        <Link
           to="/patient-feedback"
           style={linkStyle}
>
        <FaCommentDots />
             Patient Feedback
       </Link>


        <Link to="/emergency-requests" style={linkStyle}>
          <FaAmbulance />
          Emergency Requests
        </Link>

        <Link to="/doctor-schedules" style={linkStyle}>
          <FaClock />
          Doctor Schedules
        </Link>

        <Link to="/audit-logs" style={linkStyle}>
          <FaClipboardList />
          Audit Logs
        </Link>

        <Link to="/reports" style={linkStyle}>
          <FaChartBar />
          Reports
        </Link>

        {role === "admin" && (
        <Link
        to="/admin-analytics"
        style={linkStyle}
        >
        <FaChartLine />
          Admin Analytics
        </Link>
          )}

        {(role === "admin" ||
          role === "receptionist") && (
          <Link to="/doctors" style={linkStyle}>
            <FaUserMd />
            Doctors
          </Link>
        )}

        <Link to="/appointments" style={linkStyle}>
          <FaCalendarCheck />
          Appointments
        </Link>

        <Link
          to="/video-consultations"
          style={linkStyle}
        >
          <FaVideo />
          Video Consultations
        </Link>

        <Link to="/doctor-slots" style={linkStyle}>
          <FaCalendarAlt />
          Doctor Slots
        </Link>

        <Link to="/check-ins" style={linkStyle}>
          <FaHospitalUser />
          Check Ins
        </Link>

        {role === "admin" && (
          <Link
            to="/consultation-notes"
            style={linkStyle}
          >
            <FaNotesMedical />
            Consultation Notes
          </Link>
        )}

        {role === "admin" && (
          <Link
            to="/patient-discharges"
            style={linkStyle}
          >
            <FaProcedures />
            Patient Discharges
          </Link>
        )}

        {role === "admin" && (
          <Link
            to="/billing"
            style={linkStyle}
          >
            <FaMoneyBillWave />
            Billing
          </Link>
        )}

        <Link to="/ai-assistant" style={linkStyle}>
        <FaRobot />
                  AI Assistant
        </Link>

        <button
          className="btn btn-danger mt-3"
          onClick={handleLogout}
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;