import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function PatientFeedback() {

const user = JSON.parse(
localStorage.getItem("user")
);

const role = user?.role || "";

const [feedbacks, setFeedbacks] = useState([]);

const [formData, setFormData] = useState({
patient_name: "",
feedback: "",
rating: 5,
});

const [editingId, setEditingId] = useState(null);

useEffect(() => {
loadFeedbacks();
}, []);

const loadFeedbacks = async () => {
try {
const response = await API.get(
"/patient-feedback/"
);


  setFeedbacks(response.data);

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

const submitFeedback = async () => {
  try {

 if (editingId !== null) {

    console.log(
  "PUT URL:",
  `/patient-feedback/${editingId}`
);

     console.log(
  "UPDATE URL =",
  `http://127.0.0.1:8000/patient-feedback/${editingId}`
);

await API.put(
  `/patient-feedback/${editingId}`,
  formData
);


      alert(
        "Feedback Updated Successfully"
      );

      setEditingId(null);

    } else {

      await API.post(
        "/patient-feedback/",
        formData
      );

      alert(
        "Feedback Added Successfully"
      );
    }

    setFormData({
  patient_name: "",
  feedback: "",
  rating: 5,
});

await loadFeedbacks();

  } catch (error) {
    console.log(error);
    alert(
      "Operation Failed"
    );
  }
};

const deleteFeedback = async (id) => {
try {


  await API.delete(
    `/patient-feedback/${id}`
  );

  alert(
    "Feedback Deleted Successfully"
  );

  loadFeedbacks();

} 

catch (error) {
  console.log(error);

  console.log(
    error.response?.data
  );

  alert(
    JSON.stringify(
      error.response?.data
    )
  );
}

};

const editFeedback = (item) => {

  console.log("EDIT CLICKED:", item);

  setEditingId(item.id);

  setFormData({
    patient_name: item.patient_name,
    feedback: item.feedback,
    rating: item.rating,
  });

};

return (
<div style={{ display: "flex" }}> <Sidebar />


  <div
    style={{
      marginLeft: "280px",
      width: "100%",
      padding: "30px",
      background: "#f8fafc",
      minHeight: "100vh",
    }}
  >
    <h2>Patient Feedback</h2>

    <div className="card shadow p-4 mt-4">

     <h4>
        {editingId !== null
        ? "Edit Feedback"
        : "Submit Feedback"}
    </h4>

      <div className="row">

        <div className="col-md-4 mb-3">
          <input
            type="text"
            className="form-control"
            name="patient_name"
            placeholder="Patient Name"
            value={formData.patient_name}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4 mb-3">
          <input
            type="number"
            className="form-control"
            name="rating"
            min="1"
            max="5"
            placeholder="Rating"
            value={formData.rating}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-12 mb-3">
          <textarea
            className="form-control"
            rows="3"
            name="feedback"
            placeholder="Feedback"
            value={formData.feedback}
            onChange={handleChange}
          />
        </div>

      </div>

      {role === "admin" && (
        <button
          className="btn btn-primary"
          onClick={submitFeedback}
        >
          {editingId !== null
           ? "Update Feedback"
           : "Submit Feedback"}
        </button>
      )}
    </div>

    <div className="card shadow p-4 mt-4">
      <h4>Feedback List</h4>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Feedback</th>
            <th>Rating</th>

            {role === "admin" && (
              <th>Actions</th>
            )}
          </tr>
        </thead>

        <tbody>
          {feedbacks.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.patient_name}</td>
              <td>{item.feedback}</td>
              <td>{item.rating}</td>

              {role === "admin" && (
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() =>
                      editFeedback(item)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteFeedback(item.id)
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

export default PatientFeedback;
