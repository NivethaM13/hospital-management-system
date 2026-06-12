import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

import {
FaUserInjured,
FaUserMd,
FaCalendarCheck,
FaMoneyBillWave,
} from "react-icons/fa";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

function Dashboard() {
const [patients, setPatients] = useState(0);
const [doctors, setDoctors] = useState(0);
const [appointments, setAppointments] = useState(0);
const [revenue, setRevenue] = useState(0);
const [recentAppointments, setRecentAppointments] = useState([]);

useEffect(() => {
loadData();
}, []);

const loadData = async () => {
try {
const patientRes = await API.get("/patients");
const doctorRes = await API.get("/doctors");
const appointmentRes = await API.get("/appointments");
const billRes = await API.get("/bills");


  setPatients(patientRes.data.length);
  setDoctors(doctorRes.data.length);
  setAppointments(appointmentRes.data.length);

  setRecentAppointments(
    appointmentRes.data.slice(-5).reverse()
  );

  const totalRevenue = billRes.data.reduce(
    (sum, bill) => sum + Number(bill.amount),
    0
  );

  setRevenue(totalRevenue);
} catch (error) {
  console.log(error);
}


};

const chartData = {
labels: ["Patients", "Doctors", "Appointments"],
datasets: [
{
label: "Hospital Statistics",
data: [patients, doctors, appointments],
backgroundColor: [
"#2563eb",
"#16a34a",
"#f59e0b",
],
},
],
};

return (
<div style={{ display: "flex" }}> <Sidebar />


  <div
    style={{
      marginLeft: "280px",
      padding: "30px",
      width: "100%",
      background: "#f8fafc",
      minHeight: "100vh",
    }}
  >
    <h1
      style={{
        fontWeight: "bold",
        marginBottom: "5px",
      }}
    >
      MediCare Plus Dashboard
    </h1>

    <p style={{ color: "#64748b" }}>
      Welcome to Hospital Management System
    </p>

    <div className="row mt-4">
      <div className="col-md-3">
        <div
          className="card shadow border-0"
          style={{
            background: "#2563eb",
            color: "white",
            borderRadius: "15px",
          }}
        >
          <div className="card-body d-flex justify-content-between align-items-center">
            <div>
              <h6>Total Patients</h6>
              <h2>{patients}</h2>
            </div>

            <FaUserInjured size={40} />
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div
          className="card shadow border-0"
          style={{
            background: "#16a34a",
            color: "white",
            borderRadius: "15px",
          }}
        >
          <div className="card-body d-flex justify-content-between align-items-center">
            <div>
              <h6>Total Doctors</h6>
              <h2>{doctors}</h2>
            </div>

            <FaUserMd size={40} />
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div
          className="card shadow border-0"
          style={{
            background: "#f59e0b",
            color: "white",
            borderRadius: "15px",
          }}
        >
          <div className="card-body d-flex justify-content-between align-items-center">
            <div>
              <h6>Appointments</h6>
              <h2>{appointments}</h2>
            </div>

            <FaCalendarCheck size={40} />
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div
          className="card shadow border-0"
          style={{
            background: "#dc2626",
            color: "white",
            borderRadius: "15px",
          }}
        >
          <div className="card-body d-flex justify-content-between align-items-center">
            <div>
              <h6>Revenue</h6>
              <h2>₹{revenue}</h2>
            </div>

            <FaMoneyBillWave size={40} />
          </div>
        </div>
      </div>
    </div>

    <div
      className="card shadow mt-5 border-0"
      style={{
        padding: "20px",
        borderRadius: "15px",
      }}
    >
      <h3>Hospital Analytics</h3>

      <Bar data={chartData} />
    </div>

    <div
      className="card shadow mt-5 border-0"
      style={{
        padding: "20px",
        borderRadius: "15px",
      }}
    >
      <h3>Recent Appointments</h3>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {recentAppointments.map((appointment) => (
            <tr key={appointment.id}>
              <td>{appointment.patient_name}</td>
              <td>{appointment.doctor_name}</td>
              <td>{appointment.appointment_date}</td>
              <td>{appointment.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>


);
}

export default Dashboard;
