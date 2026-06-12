import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import PageNavigation from "../components/PageNavigation";

function AdminAnalytics() {

const [analytics, setAnalytics] = useState({
total_appointments: 0,
total_patients: 0,
total_doctors: 0,
total_departments: 0,
total_revenue: 0,
patient_satisfaction: 0,
});

useEffect(() => {
loadAnalytics();
}, []);

const loadAnalytics = async () => {
try {
const response = await API.get(
"/admin-analytics/"
);


  setAnalytics(response.data);

} catch (error) {
  console.log(error);
}


};

return (
<div style={{ display: "flex" }}> <Sidebar />


 <div
  style={{
    marginLeft: "280px",
    width: "100%",
    padding: "30px",
    background: "#f8fafc",
    minHeight: "100vh",
  }}
>

  <PageNavigation />


    <div className="mb-4">
      <h2 className="fw-bold">
        📊 Advanced Admin Analytics
      </h2>

      <p className="text-muted">
        Monitor hospital performance,
        revenue, patient satisfaction,
        doctors, departments and appointments.
      </p>
    </div>

    <div className="row mt-4">

      <div className="col-md-4 mb-4">
        <div
          className="card shadow border-0 p-4"
          style={{
            borderRadius: "15px",
            background:
              "linear-gradient(135deg,#2563eb,#3b82f6)",
            color: "white",
          }}
        >
          <h5>Total Appointments</h5>
          <h2>{analytics.total_appointments}</h2>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div
          className="card shadow border-0 p-4"
          style={{
            borderRadius: "15px",
            background:
              "linear-gradient(135deg,#16a34a,#22c55e)",
            color: "white",
          }}
        >
          <h5>Total Patients</h5>
          <h2>{analytics.total_patients}</h2>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div
          className="card shadow border-0 p-4"
          style={{
            borderRadius: "15px",
            background:
              "linear-gradient(135deg,#9333ea,#a855f7)",
            color: "white",
          }}
        >
          <h5>Total Doctors</h5>
          <h2>{analytics.total_doctors}</h2>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div
          className="card shadow border-0 p-4"
          style={{
            borderRadius: "15px",
            background:
              "linear-gradient(135deg,#0891b2,#06b6d4)",
            color: "white",
          }}
        >
          <h5>Total Departments</h5>
          <h2>{analytics.total_departments}</h2>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div
          className="card shadow border-0 p-4"
          style={{
            borderRadius: "15px",
            background:
              "linear-gradient(135deg,#ea580c,#f97316)",
            color: "white",
          }}
        >
          <h5>Total Revenue</h5>
          <h2>₹{analytics.total_revenue}</h2>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div
          className="card shadow border-0 p-4"
          style={{
            borderRadius: "15px",
            background:
              "linear-gradient(135deg,#dc2626,#ef4444)",
            color: "white",
          }}
        >
          <h5>Patient Satisfaction</h5>
          <h2>{analytics.patient_satisfaction} / 5</h2>
        </div>
      </div>

    </div>

    <div className="card shadow border-0 mt-4 p-4">
      <h4 className="mb-3">
        🏥 Hospital Performance Summary
      </h4>

      <div className="row">

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Total Patients</h6>
            <h3>{analytics.total_patients}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Total Doctors</h6>
            <h3>{analytics.total_doctors}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Departments</h6>
            <h3>{analytics.total_departments}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Patient Rating</h6>
            <h3>{analytics.patient_satisfaction}/5</h3>
          </div>
        </div>

      </div>
    </div>

    <div className="card shadow border-0 mt-4 p-4">
      <h4 className="mb-3">
        👨‍⚕️ Doctor Performance Metrics
      </h4>

      <div className="row">

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Total Doctors</h6>
            <h3>{analytics.total_doctors}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Active Departments</h6>
            <h3>{analytics.total_departments}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Average Rating</h6>
            <h3>{analytics.patient_satisfaction}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="border rounded p-3">
            <h6>Efficiency</h6>
            <h3>Excellent</h3>
          </div>
        </div>

      </div>
    </div>

  </div>
</div>

);
}

export default AdminAnalytics;
