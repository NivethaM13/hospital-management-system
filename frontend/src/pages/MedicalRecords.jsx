import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function MedicalRecords() {
  const [records, setRecords] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [visitDate, setVisitDate] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const response = await API.get("/medical-records");
      setRecords(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveRecord = async () => {
    try {
      const recordData = {
        patient_name: patientName,
        diagnosis,
        treatment,
        doctor_name: doctorName,
        visit_date: visitDate,
      };

      if (editingId) {
        await API.put(
          `/medical-records/${editingId}`,
          recordData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/medical-records",
          recordData
        );
      }

      setPatientName("");
      setDiagnosis("");
      setTreatment("");
      setDoctorName("");
      setVisitDate("");

      fetchRecords();

      toast.success(
        "Medical Record Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Medical Record"
      );
    }
  };

  const editRecord = (record) => {
    setEditingId(record.id);

    setPatientName(record.patient_name);
    setDiagnosis(record.diagnosis);
    setTreatment(record.treatment);
    setDoctorName(record.doctor_name);
    setVisitDate(record.visit_date);
  };

  const deleteRecord = async (id) => {
    try {
      await API.delete(
        `/medical-records/${id}`
      );

      fetchRecords();

      toast.success(
        "Medical Record Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Medical Record"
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
        <h1>Medical Records</h1>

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
                ? "Update Record"
                : "Add Record"}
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
                placeholder="Diagnosis"
                value={diagnosis}
                onChange={(e) =>
                  setDiagnosis(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Treatment"
                value={treatment}
                onChange={(e) =>
                  setTreatment(e.target.value)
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
                value={visitDate}
                onChange={(e) =>
                  setVisitDate(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveRecord}
              >
                {editingId
                  ? "Update Record"
                  : "Add Record"}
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
          <h3>Medical Records List</h3>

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
                <th>Diagnosis</th>
                <th>Treatment</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {records
                .filter((record) =>
                  record.patient_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.patient_name}</td>
                    <td>{record.diagnosis}</td>
                    <td>{record.treatment}</td>
                    <td>{record.doctor_name}</td>
                    <td>{record.visit_date}</td>

                    <td>
                      {isAdmin && (
                        <>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() =>
                              editRecord(record)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              deleteRecord(record.id)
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

export default MedicalRecords;