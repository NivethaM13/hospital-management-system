import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  const [fullName, setFullName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [experience, setExperience] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await API.get("/doctors");
      setDoctors(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveDoctor = async () => {
    try {
      const doctorData = {
        full_name: fullName,
        specialization,
        phone,
        email,
        experience: Number(experience),
      };

      if (editingId) {
        await API.put(`/doctors/${editingId}`, doctorData);
        setEditingId(null);
      } else {
        await API.post("/doctors", doctorData);
      }

      setFullName("");
      setSpecialization("");
      setPhone("");
      setEmail("");
      setExperience("");

      fetchDoctors();

    toast.success("Doctor Saved Successfully");
    } catch (error) {
      console.log(error);

      if (error.response) {
       toast.error(JSON.stringify(error.response.data));
      } else {
       toast.error("Failed to Save Doctor");
      }
    }
  };

  const editDoctor = (doctor) => {
    setEditingId(doctor.id);

    setFullName(doctor.full_name);
    setSpecialization(doctor.specialization);
    setPhone(doctor.phone);
    setEmail(doctor.email);
    setExperience(doctor.experience);
  };

  const deleteDoctor = async (id) => {
    try {
      await API.delete(`/doctors/${id}`);

      fetchDoctors();

     toast.success("Doctor Deleted Successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to Delete Doctor");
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
        <h1>Doctors Management</h1>

        {isAdmin && (
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              marginBottom: "20px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>
              {editingId
                ? "Update Doctor"
                : "Add Doctor"}
            </h3>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />

              <input
                type="text"
                className="form-control"
                placeholder="Specialization"
                value={specialization}
                onChange={(e) =>
                  setSpecialization(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="number"
                className="form-control"
                placeholder="Experience"
                value={experience}
                onChange={(e) =>
                  setExperience(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveDoctor}
              >
                {editingId
                  ? "Update Doctor"
                  : "Add Doctor"}
              </button>
            </div>
          </div>
        )}

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Doctor List</h3>

          <div className="mb-3 mt-3">
  <input
    type="text"
    className="form-control"
    placeholder="Search Doctor Name or Specialization"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Specialization</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Experience</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors
  .filter(
    (doctor) =>
      doctor.full_name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      doctor.specialization
        .toLowerCase()
        .includes(search.toLowerCase())
  )
  .map((doctor) => (
                <tr key={doctor.id}>
                  <td>{doctor.id}</td>
                  <td>{doctor.full_name}</td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.phone}</td>
                  <td>{doctor.email}</td>
                  <td>{doctor.experience}</td>

                  <td>
                    {isAdmin && (
                      <>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() =>
                            editDoctor(doctor)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteDoctor(doctor.id)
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

          {doctors.length === 0 && (
            <p>No doctors found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Doctors;