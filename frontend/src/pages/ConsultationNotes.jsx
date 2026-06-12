
import React, { useEffect, useState } from "react";
import axios from "axios";

function ConsultationNotes() {
  const [notes, setNotes] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [appointmentId, setAppointmentId] = useState("");

  const [symptoms, setSymptoms] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatmentPlan, setTreatmentPlan] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/consultation-notes/"
      );

      setNotes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const clearForm = () => {
    setEditingId(null);
    setPatientId("");
    setDoctorId("");
    setAppointmentId("");
    setSymptoms("");
    setDiagnosis("");
    setTreatmentPlan("");
    setFollowUpDate("");
  };

  const createNote = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/consultation-notes/create",
        {
          patient_id: Number(patientId),
          doctor_id: Number(doctorId),
          appointment_id: Number(appointmentId),
          symptoms,
          diagnosis,
          treatment_plan: treatmentPlan,
          follow_up_date: followUpDate,
        }
      );

      alert("Consultation Note Created");

      fetchNotes();
      clearForm();

    } catch (error) {
      console.log(error);
      alert("Error creating consultation note");
    }
  };

  const updateNote = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/consultation-notes/${editingId}`,
        {
          patient_id: Number(patientId),
          doctor_id: Number(doctorId),
          appointment_id: Number(appointmentId),
          symptoms,
          diagnosis,
          treatment_plan: treatmentPlan,
          follow_up_date: followUpDate,
        }
      );

      alert("Consultation Note Updated");

      fetchNotes();
      clearForm();

    } catch (error) {
      console.log(error);
      alert("Error updating note");
    }
  };

  const deleteNote = async (noteId) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/consultation-notes/${noteId}`
      );

      alert("Consultation Note Deleted");

      fetchNotes();

    } catch (error) {
      console.log(error);
      alert("Error deleting note");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Consultation Notes</h2>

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

        <div className="col-md-6 mb-2">
          <textarea
            className="form-control"
            placeholder="Symptoms"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
        </div>

        <div className="col-md-6 mb-2">
          <textarea
            className="form-control"
            placeholder="Diagnosis"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
          />
        </div>

        <div className="col-md-6 mb-2">
          <textarea
            className="form-control"
            placeholder="Treatment Plan"
            value={treatmentPlan}
            onChange={(e) => setTreatmentPlan(e.target.value)}
          />
        </div>

        <div className="col-md-3 mb-2">
          <input
            type="date"
            className="form-control"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
          />
        </div>

        <div className="col-md-3 mb-2">
          <button
            className="btn btn-primary"
            onClick={
              editingId
                ? updateNote
                : createNote
            }
          >
            {editingId
              ? "Update Note"
              : "Save Note"}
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
            <th>Symptoms</th>
            <th>Diagnosis</th>
            <th>Treatment</th>
            <th>Follow Up</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td>{note.id}</td>
              <td>{note.patient_id}</td>
              <td>{note.doctor_id}</td>
              <td>{note.appointment_id}</td>
              <td>{note.symptoms}</td>
              <td>{note.diagnosis}</td>
              <td>{note.treatment_plan}</td>
              <td>{note.follow_up_date}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => {
                    setEditingId(note.id);
                    setPatientId(note.patient_id);
                    setDoctorId(note.doctor_id);
                    setAppointmentId(note.appointment_id);
                    setSymptoms(note.symptoms);
                    setDiagnosis(note.diagnosis);
                    setTreatmentPlan(note.treatment_plan);
                    setFollowUpDate(note.follow_up_date);
                  }}
                >
                  Edit
                </button>
              </td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteNote(note.id)}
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

export default ConsultationNotes;

