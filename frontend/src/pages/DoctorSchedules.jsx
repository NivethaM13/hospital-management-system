import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function DoctorSchedules() {
  const [schedules, setSchedules] = useState([]);

  const [doctorName, setDoctorName] = useState("");
  const [availableDay, setAvailableDay] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const response = await API.get("/doctor-schedules");
      setSchedules(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveSchedule = async () => {
    try {
      const scheduleData = {
        doctor_name: doctorName,
        available_day: availableDay,
        start_time: startTime,
        end_time: endTime,
      };

      if (editingId) {
        await API.put(
          `/doctor-schedules/${editingId}`,
          scheduleData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/doctor-schedules",
          scheduleData
        );
      }

      setDoctorName("");
      setAvailableDay("");
      setStartTime("");
      setEndTime("");

      fetchSchedules();

      toast.success(
        "Schedule Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Schedule"
      );
    }
  };

  const editSchedule = (schedule) => {
    setEditingId(schedule.id);

    setDoctorName(schedule.doctor_name);
    setAvailableDay(schedule.available_day);
    setStartTime(schedule.start_time);
    setEndTime(schedule.end_time);
  };

  const deleteSchedule = async (id) => {
    try {
      await API.delete(`/doctor-schedules/${id}`);

      fetchSchedules();

      toast.success(
        "Schedule Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Schedule"
      );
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
        <h1>Doctor Schedules</h1>

        {isAdmin && (
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          >
            <h3>
              {editingId
                ? "Update Schedule"
                : "Add Schedule"}
            </h3>

            <div className="d-flex flex-wrap gap-2 mt-3">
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
                type="text"
                className="form-control"
                placeholder="Available Day"
                value={availableDay}
                onChange={(e) =>
                  setAvailableDay(e.target.value)
                }
              />

              <input
                type="time"
                className="form-control"
                value={startTime}
                onChange={(e) =>
                  setStartTime(e.target.value)
                }
              />

              <input
                type="time"
                className="form-control"
                value={endTime}
                onChange={(e) =>
                  setEndTime(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveSchedule}
              >
                {editingId
                  ? "Update Schedule"
                  : "Add Schedule"}
              </button>
            </div>
          </div>
        )}

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Schedule List</h3>

          <input
            type="text"
            className="form-control mt-3"
            placeholder="Search Doctor"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Day</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {schedules
                .filter((schedule) =>
                  schedule.doctor_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((schedule) => (
                  <tr key={schedule.id}>
                    <td>{schedule.id}</td>
                    <td>{schedule.doctor_name}</td>
                    <td>{schedule.available_day}</td>
                    <td>{schedule.start_time}</td>
                    <td>{schedule.end_time}</td>

                    <td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editSchedule(schedule)
        }
      >
        Edit
      </button>


  <button
    className="btn btn-danger btn-sm"
    onClick={() =>
      deleteSchedule(schedule.id)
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
        </div>
      </div>
    </div>
  );
}

export default DoctorSchedules;