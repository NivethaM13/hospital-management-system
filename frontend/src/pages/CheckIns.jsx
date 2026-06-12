import React, { useEffect, useState } from "react";
import axios from "axios";

function CheckIns() {
  const [checkIns, setCheckIns] = useState([]);

  const [patientId, setPatientId] = useState("");
  const [appointmentId, setAppointmentId] = useState("");

  useEffect(() => {
    fetchCheckIns();
  }, []);

  const fetchCheckIns = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/check-ins/"
      );

      setCheckIns(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createCheckIn = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/check-ins/create",
        {
          patient_id: Number(patientId),
          appointment_id: Number(appointmentId),
        }
      );

      alert("Patient Checked In");

      fetchCheckIns();

      setPatientId("");
      setAppointmentId("");

    } catch (error) {
      console.log(error);
      alert("Error creating check-in");
    }
  };

  const updateStatus = async (
    checkInId,
    status
  ) => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/check-ins/${checkInId}/status?status=${status}`
      );

      fetchCheckIns();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Patient Check-Ins</h2>

      <div className="row mt-3">

        <div className="col-md-4">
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

        <div className="col-md-4">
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

        <div className="col-md-4">
          <button
            className="btn btn-primary"
            onClick={createCheckIn}
          >
            Check In Patient
          </button>
        </div>

      </div>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient ID</th>
            <th>Appointment ID</th>
            <th>Queue No</th>
            <th>Check In Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {checkIns.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.patient_id}</td>
              <td>{item.appointment_id}</td>
              <td>{item.queue_number}</td>
              <td>{item.check_in_time}</td>

              <td>{item.status}</td>

              <td>
                {item.status === "Checked In" ||
                item.status === "Waiting" ? (
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() =>
                      updateStatus(
                        item.id,
                        "In Consultation"
                      )
                    }
                  >
                    Start
                  </button>
                ) : item.status ===
                  "In Consultation" ? (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() =>
                      updateStatus(
                        item.id,
                        "Completed"
                      )
                    }
                  >
                    Complete
                  </button>
                ) : (
                  "Done"
                )}
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CheckIns;