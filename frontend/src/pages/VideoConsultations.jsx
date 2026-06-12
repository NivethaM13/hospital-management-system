import React, { useEffect, useState } from "react";
import axios from "axios";

function VideoConsultations() {
  const [consultations, setConsultations] = useState([]);

  const [appointmentId, setAppointmentId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [patientId, setPatientId] = useState("");

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/video-consultations/"
      );

      setConsultations(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createConsultation = async () => {
    try {
      await axios.post(
        `http://127.0.0.1:8000/video-consultations/create?appointment_id=${appointmentId}&doctor_id=${doctorId}&patient_id=${patientId}`
      );

      alert("Consultation Created");

      fetchConsultations();

      setAppointmentId("");
      setDoctorId("");
      setPatientId("");

    } catch (error) {
      console.log(error);
      alert("Error creating consultation");
    }
  };

  const updateStatus = async (
    consultationId,
    status
  ) => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/video-consultations/${consultationId}/status?status=${status}`
      );

      fetchConsultations();

    } catch (error) {
      console.log(error);
      alert("Error updating status");
    }
  };

  const deleteConsultation = async (
    consultationId
  ) => {
    if (
      !window.confirm(
        "Delete this consultation?"
      )
    ) {
      return;
    }

    try {
      await axios.delete(
        `http://127.0.0.1:8000/video-consultations/${consultationId}`
      );

      alert("Consultation Deleted");

      fetchConsultations();

    } catch (error) {
      console.log(error);
      alert("Error deleting consultation");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Video Consultations</h2>

      <div className="row mt-3">

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Appointment ID"
            value={appointmentId}
            onChange={(e) =>
              setAppointmentId(e.target.value)
            }
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Doctor ID"
            value={doctorId}
            onChange={(e) =>
              setDoctorId(e.target.value)
            }
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Patient ID"
            value={patientId}
            onChange={(e) =>
              setPatientId(e.target.value)
            }
          />
        </div>

        <div className="col-md-3">
          <button
            className="btn btn-primary"
            onClick={createConsultation}
          >
            Create Consultation
          </button>
        </div>

      </div>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Doctor</th>
            <th>Patient</th>
            <th>Status</th>
            <th>Meeting Link</th>
            <th>Update Status</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {consultations.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.doctor_id}</td>
              <td>{item.patient_id}</td>

              <td>{item.status}</td>

              <td>
                <a
                  href={item.meeting_link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join Meeting
                </a>
              </td>

              <td>
                <select
                  className="form-select"
                  value={item.status}
                  onChange={(e) =>
                    updateStatus(
                      item.id,
                      e.target.value
                    )
                  }
                >
                  <option value="Scheduled">
                    Scheduled
                  </option>
                  <option value="In Progress">
                    In Progress
                  </option>
                  <option value="Completed">
                    Completed
                  </option>
                  <option value="Cancelled">
                    Cancelled
                  </option>
                </select>
              </td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    deleteConsultation(item.id)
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

export default VideoConsultations;

