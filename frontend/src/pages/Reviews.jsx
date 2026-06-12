import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Reviews() {
  const [reviews, setReviews] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await API.get("/reviews");
      setReviews(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveReview = async () => {
    try {
      const reviewData = {
        patient_name: patientName,
        doctor_name: doctorName,
        rating: Number(rating),
        comment,
      };

      if (editingId) {
        await API.put(
          `/reviews/${editingId}`,
          reviewData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/reviews",
          reviewData
        );
      }

      setPatientName("");
      setDoctorName("");
      setRating("");
      setComment("");

      fetchReviews();

      toast.success(
        "Review Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Review"
      );
    }
  };

  const editReview = (review) => {
    setEditingId(review.id);

    setPatientName(review.patient_name);
    setDoctorName(review.doctor_name);
    setRating(review.rating);
    setComment(review.comment);
  };

  const deleteReview = async (id) => {
    try {
      await API.delete(`/reviews/${id}`);

      fetchReviews();

      toast.success(
        "Review Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Review"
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
        <h1>Reviews</h1>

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
                ? "Update Review"
                : "Add Review"}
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
                type="number"
                className="form-control"
                placeholder="Rating (1-5)"
                value={rating}
                onChange={(e) =>
                  setRating(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Comment"
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveReview}
              >
                {editingId
                  ? "Update Review"
                  : "Add Review"}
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
          <h3>Review List</h3>

          <input
            type="text"
            className="form-control mt-3"
            placeholder="Search Patient"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {reviews
                .filter((review) =>
                  review.patient_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((review) => (
                  <tr key={review.id}>
                    <td>{review.id}</td>
                    <td>{review.patient_name}</td>
                    <td>{review.doctor_name}</td>
                    <td>{review.rating}</td>
                    <td>{review.comment}</td>
<td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editReview(review)
        }
      >
        Edit
      </button>


  <button
    className="btn btn-danger btn-sm"
    onClick={() =>
      deleteReview(review.id)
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

export default Reviews;