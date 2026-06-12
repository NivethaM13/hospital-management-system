import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function EmergencyRequests() {
  const [requests, setRequests] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const role = user?.role || "";

  const [formData, setFormData] = useState({
    patient_name: "",
    phone: "",
    emergency_type: "",
    description: "",
  });

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const response = await API.get(
        "/emergency-requests/"
      );

      setRequests(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/emergency-requests/",
        formData
      );

      alert(
        "Emergency Request Submitted Successfully"
      );

      setFormData({
        patient_name: "",
        phone: "",
        emergency_type: "",
        description: "",
      });

      loadRequests();
    } catch (error) {
      console.log(error);
      alert("Submission Failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      const token =
        localStorage.getItem("token");

      await API.delete(
        `/emergency-requests/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Request Deleted");

      loadRequests();
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          marginLeft: "280px",
          width: "100%",
          padding: "30px",
          background: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <h2 className="mb-4">
          Emergency Service Requests
        </h2>

       {(
          role === "patient" ||
          role === "receptionist" ||
          role === "admin"
         ) && (
          <div className="card shadow p-4 mb-4">


            <h4>Create Emergency Request</h4>

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="patient_name"
                    placeholder="Patient Name"
                    value={formData.patient_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="emergency_type"
                    placeholder="Emergency Type"
                    value={formData.emergency_type}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <textarea
                    className="form-control"
                    rows="3"
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button
                className="btn btn-danger"
                type="submit"
              >
                Submit Emergency Request
              </button>
            </form>
          </div>
        )}

        <div className="card shadow p-4">
          <h4>Emergency Requests</h4>

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Phone</th>
                <th>Emergency Type</th>
                <th>Priority</th>
                <th>Status</th>

                {role === "admin" && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td>{request.id}</td>
                  <td>{request.patient_name}</td>
                  <td>{request.phone}</td>
                  <td>{request.emergency_type}</td>
                  <td>{request.priority}</td>
                  <td>{request.status}</td>
                 

                 {role === "admin" && (
               <td>
               <button
                className="btn btn-warning btn-sm me-2"
                onClick={() =>
                 alert(
                      "Edit feature will be connected next"
            )
              }
                >
                          Edit
                </button>

               <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
            handleDelete(
          request.id
        )
      }
    >
      Delete
    </button>
  </td>
)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmergencyRequests;