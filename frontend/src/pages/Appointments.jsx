import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

 const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await API.get("/appointments");
      setAppointments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveAppointment = async () => {
    try {
      const appointmentData = {
        patient_name: patientName,
        doctor_name: doctorName,
        appointment_date: appointmentDate,
        appointment_time: appointmentTime,
        status,
      };

      if (editingId) {
        await API.put(
          `/appointments/${editingId}`,
          appointmentData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/appointments",
          appointmentData
        );
      }

      setPatientName("");
      setDoctorName("");
      setAppointmentDate("");
      setAppointmentTime("");
      setStatus("");

      fetchAppointments();
      toast.success("Appointment Saved Successfully");
    } catch (error) {
      console.log(error);

      if (error.response) {
        toast.error(JSON.stringify(error.response.data));
      } else {
        toast.error("Failed to Save Appointment");
      }
    }
  };

  const editAppointment = (appointment) => {
    setEditingId(appointment.id);

    setPatientName(appointment.patient_name);
    setDoctorName(appointment.doctor_name);
    setAppointmentDate(appointment.appointment_date);
    setAppointmentTime(appointment.appointment_time);
    setStatus(appointment.status);
  };

  const deleteAppointment = async (id) => {
    try {
      await API.delete(`/appointments/${id}`);

      fetchAppointments();

     toast.success("Appointment Deleted Successfully");
    } catch (error) {
      console.log(error);
     toast.error("Failed to Delete Appointment");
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
        <h1>Appointments Management</h1>

        {isAdmin && (
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              marginBottom: "20px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>
              {editingId
                ? "Update Appointment"
                : "Add Appointment"}
            </h3>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <input
                type="text"
                className="form-control"
                placeholder="Patient Name"
                value={patientName}
                onChange={(e) =>
                  setPatientName(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Doctor Name"
                value={doctorName}
                onChange={(e) =>
                  setDoctorName(e.target.value)
                }
              />

              <input
                type="date"
                className="form-control"
                value={appointmentDate}
                onChange={(e) =>
                  setAppointmentDate(e.target.value)
                }
              />

              <input
                type="time"
                className="form-control"
                value={appointmentTime}
                onChange={(e) =>
                  setAppointmentTime(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveAppointment}
              >
                {editingId
                  ? "Update Appointment"
                  : "Add Appointment"}
              </button>
            </div>
          </div>
        )}

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Appointment List</h3>

         <div className="mb-3 mt-3">
         <input
           type="text"
           className="form-control"
           placeholder="Search Patient, Doctor or Status"
           value={search}
           onChange={(e) => setSearch(e.target.value)}
         />
        </div>

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments
                   .filter(
              (appointment) =>
               appointment.patient_name
                  .toLowerCase()
                  .includes(search.toLowerCase()) ||
              appointment.doctor_name
                  .toLowerCase()
                  .includes(search.toLowerCase()) ||
              appointment.status
                  .toLowerCase()
                 .includes(search.toLowerCase())
           )
                  .map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.id}</td>
                  <td>{appointment.patient_name}</td>
                  <td>{appointment.doctor_name}</td>
                  <td>{appointment.appointment_date}</td>
                  <td>{appointment.appointment_time}</td>
                  <td>{appointment.status}</td>
<td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editAppointment(
            appointment
          )
        }
      >
        Edit
      </button>

      <button
        className="btn btn-danger btn-sm"
        onClick={() =>
          deleteAppointment(
            appointment.id
          )
        }
      >
        Delete
      </button>
    </>
  )}
</td>
                </tr>
              ))}
            </tbody>
          </table>

          {appointments.length === 0 && (
            <p>No appointments found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Appointments;