import React, { useEffect, useState } from "react";
import axios from "axios";

function DoctorSlots() {
  const [slots, setSlots] = useState([]);

  const [doctorId, setDoctorId] = useState("");
  const [slotDate, setSlotDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/doctor-slots/"
      );

      setSlots(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createSlot = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/doctor-slots/create",
        {
          doctor_id: Number(doctorId),
          slot_date: slotDate,
          start_time: `${startTime}:00`,
          end_time: `${endTime}:00`,
        }
      );

      alert("Slot Created");

      fetchSlots();

      setDoctorId("");
      setSlotDate("");
      setStartTime("");
      setEndTime("");

    } catch (error) {
      console.log(error.response?.data);
      alert(JSON.stringify(error.response?.data));
    }
  };

  const updateSlot = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/doctor-slots/${editingId}`,
        {
          doctor_id: Number(doctorId),
          slot_date: slotDate,
          start_time: `${startTime}:00`,
          end_time: `${endTime}:00`,
        }
      );

      alert("Slot Updated");

      fetchSlots();

      setEditingId(null);
      setDoctorId("");
      setSlotDate("");
      setStartTime("");
      setEndTime("");

    } catch (error) {
      console.log(error);
      alert("Error updating slot");
    }
  };

  const bookSlot = async (slotId) => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/doctor-slots/${slotId}/book`
      );

      alert("Slot Booked Successfully");

      fetchSlots();

    } catch (error) {
      console.log(error);
      alert("Error booking slot");
    }
  };

  const deleteSlot = async (slotId) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/doctor-slots/${slotId}`
      );

      alert("Slot Deleted");

      fetchSlots();

    } catch (error) {
      console.log(error);
      alert("Error deleting slot");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Doctor Slots</h2>

      {JSON.parse(localStorage.getItem("user"))?.role === "admin" && (
        <div className="row mt-3">

          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              placeholder="Doctor ID"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              value={slotDate}
              onChange={(e) => setSlotDate(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <input
              type="time"
              className="form-control"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <input
              type="time"
              className="form-control"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <button
              className="btn btn-primary"
              onClick={
                editingId
                  ? updateSlot
                  : createSlot
              }
            >
              {editingId
                ? "Update Slot"
                : "Create Slot"}
            </button>
          </div>

        </div>
      )}

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Doctor ID</th>
            <th>Date</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Booked</th>
            <th>Action</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {slots.map((slot) => (
            <tr key={slot.id}>
              <td>{slot.id}</td>
              <td>{slot.doctor_id}</td>
              <td>{slot.slot_date}</td>
              <td>{slot.start_time}</td>
              <td>{slot.end_time}</td>

              <td>
                {slot.is_booked ? "Yes" : "No"}
              </td>

              <td>
                {!slot.is_booked && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => bookSlot(slot.id)}
                    >
                      Book
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => {
                        setEditingId(slot.id);
                        setDoctorId(slot.doctor_id);
                        setSlotDate(slot.slot_date);
                        setStartTime(
                          slot.start_time.substring(0, 5)
                        );
                        setEndTime(
                          slot.end_time.substring(0, 5)
                        );
                      }}
                    >
                      Edit
                    </button>
                  </>
                )}
              </td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteSlot(slot.id)}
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

export default DoctorSlots;

