import { useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Reports() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);

  const loadPatients = async () => {
    try {
      const response = await API.get("/reports/patients");
      setPatients(response.data);
      toast.success("Patient Report Loaded");
    } catch (error) {
      toast.error("Failed to Load Report");
    }
  };

  const loadDoctors = async () => {
    try {
      const response = await API.get("/reports/doctors");
      setDoctors(response.data);
      toast.success("Doctor Report Loaded");
    } catch (error) {
      toast.error("Failed to Load Report");
    }
  };

  const loadAppointments = async () => {
    try {
      const response = await API.get("/reports/appointments");
      setAppointments(response.data);
      toast.success("Appointment Report Loaded");
    } catch (error) {
      toast.error("Failed to Load Report");
    }
  };

  const loadBills = async () => {
    try {
      const response = await API.get("/reports/bills");
      setBills(response.data);
      toast.success("Billing Report Loaded");
    } catch (error) {
      toast.error("Failed to Load Report");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          marginLeft: "280px",
          padding: "30px",
          width: "100%",
        }}
      >
        <h1>Reports</h1>

        <div className="mb-4">
          <button
            className="btn btn-primary me-2"
            onClick={loadPatients}
          >
            Patient Report
          </button>

          <button
            className="btn btn-success me-2"
            onClick={loadDoctors}
          >
            Doctor Report
          </button>

          <button
            className="btn btn-warning me-2"
            onClick={loadAppointments}
          >
            Appointment Report
          </button>

          <button
            className="btn btn-danger"
            onClick={loadBills}
          >
            Billing Report
          </button>
        </div>

        <div className="card p-3">
          <h3>Patients ({patients.length})</h3>

          {patients.map((patient) => (
            <p key={patient.id}>
              {patient.full_name}
            </p>
          ))}

          <h3 className="mt-4">
            Doctors ({doctors.length})
          </h3>

          {doctors.map((doctor) => (
            <p key={doctor.id}>
              {doctor.full_name}
            </p>
          ))}

          <h3 className="mt-4">
            Appointments ({appointments.length})
          </h3>

          {appointments.map((appointment) => (
            <p key={appointment.id}>
              {appointment.patient_name}
            </p>
          ))}

          <h3 className="mt-4">
            Bills ({bills.length})
          </h3>

          {bills.map((bill) => (
            <p key={bill.id}>
              ₹{bill.amount}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Reports;