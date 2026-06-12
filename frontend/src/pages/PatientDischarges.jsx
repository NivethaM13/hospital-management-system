import React, { useEffect, useState } from "react";
import axios from "axios";

function PatientDischarges() {
  const [discharges, setDischarges] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [appointmentId, setAppointmentId] = useState("");
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeSummary, setDischargeSummary] = useState("");
  const [doctorRemarks, setDoctorRemarks] = useState("");
  const [finalStatus, setFinalStatus] = useState("");

  useEffect(() => {
    fetchDischarges();
  }, []);

  const fetchDischarges = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/patient-discharges/"
      );

      setDischarges(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const clearForm = () => {
    setEditingId(null);
    setPatientId("");
    setDoctorId("");
    setAppointmentId("");
    setDischargeDate("");
    setDischargeSummary("");
    setDoctorRemarks("");
    setFinalStatus("");
  };

  const createDischarge = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/patient-discharges/create",
        {
          patient_id: Number(patientId),
          doctor_id: Number(doctorId),
          appointment_id: Number(appointmentId),
          discharge_date: dischargeDate,
          discharge_summary: dischargeSummary,
          doctor_remarks: doctorRemarks,
          final_status: finalStatus,
        }
      );

      alert("Patient Discharged Successfully");

      fetchDischarges();
      clearForm();

    } catch (error) {
      console.log(error);
      alert("Error creating discharge");
    }
  };

  const updateDischarge = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/patient-discharges/${editingId}`,
        {
          patient_id: Number(patientId),
          doctor_id: Number(doctorId),
          appointment_id: Number(appointmentId),
          discharge_date: dischargeDate,
          discharge_summary: dischargeSummary,
          doctor_remarks: doctorRemarks,
          final_status: finalStatus,
        }
      );

      alert("Discharge Updated");

      fetchDischarges();
      clearForm();

    } catch (error) {
      console.log(error);
      alert("Error updating discharge");
    }
  };

  const deleteDischarge = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/patient-discharges/${id}`
      );

      alert("Discharge Deleted");

      fetchDischarges();

    } catch (error) {
      console.log(error);
      alert("Error deleting discharge");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Patient Discharges</h2>

      <div className="row mt-3">

        <div className="col-md-4 mb-2">
          <input
            type="number"
            className="form-control"
            placeholder="Patient ID"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            type="number"
            className="form-control"
            placeholder="Doctor ID"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            type="number"
            className="form-control"
            placeholder="Appointment ID"
            value={appointmentId}
            onChange={(e) => setAppointmentId(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            type="date"
            className="form-control"
            value={dischargeDate}
            onChange={(e) => setDischargeDate(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Final Status"
            value={finalStatus}
            onChange={(e) => setFinalStatus(e.target.value)}
          />
        </div>

        <div className="col-md-12 mb-2">
          <textarea
            className="form-control"
            placeholder="Discharge Summary"
            value={dischargeSummary}
            onChange={(e) => setDischargeSummary(e.target.value)}
          />
        </div>

        <div className="col-md-12 mb-2">
          <textarea
            className="form-control"
            placeholder="Doctor Remarks"
            value={doctorRemarks}
            onChange={(e) => setDoctorRemarks(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <button
            className="btn btn-primary"
            onClick={
              editingId
                ? updateDischarge
                : createDischarge
            }
          >
            {editingId
              ? "Update Discharge"
              : "Save Discharge"}
          </button>
        </div>

      </div>

      <table className="table table-bordered mt-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Appointment</th>
            <th>Date</th>
            <th>Summary</th>
            <th>Remarks</th>
            <th>Status</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {discharges.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.patient_id}</td>
              <td>{item.doctor_id}</td>
              <td>{item.appointment_id}</td>
              <td>{item.discharge_date}</td>
              <td>{item.discharge_summary}</td>
              <td>{item.doctor_remarks}</td>
              <td>{item.final_status}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => {
                    setEditingId(item.id);
                    setPatientId(item.patient_id);
                    setDoctorId(item.doctor_id);
                    setAppointmentId(item.appointment_id);
                    setDischargeDate(item.discharge_date);
                    setDischargeSummary(item.discharge_summary);
                    setDoctorRemarks(item.doctor_remarks);
                    setFinalStatus(item.final_status);
                  }}
                >
                  Edit
                </button>
              </td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    deleteDischarge(item.id)
                  }
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientDischarges;

