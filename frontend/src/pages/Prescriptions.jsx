import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [instructions, setInstructions] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await API.get("/prescriptions");
      setPrescriptions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const savePrescription = async () => {
    try {
      const prescriptionData = {
        patient_name: patientName,
        doctor_name: doctorName,
        medicine_name: medicineName,
        dosage,
        instructions,
      };

      if (editingId) {
        await API.put(
          `/prescriptions/${editingId}`,
          prescriptionData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/prescriptions",
          prescriptionData
        );
      }

      setPatientName("");
      setDoctorName("");
      setMedicineName("");
      setDosage("");
      setInstructions("");

      fetchPrescriptions();

      toast.success(
        "Prescription Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Prescription"
      );
    }
  };

  const editPrescription = (prescription) => {
    setEditingId(prescription.id);

    setPatientName(prescription.patient_name);
    setDoctorName(prescription.doctor_name);
    setMedicineName(prescription.medicine_name);
    setDosage(prescription.dosage);
    setInstructions(prescription.instructions);
  };

  const deletePrescription = async (id) => {
    try {
      await API.delete(`/prescriptions/${id}`);

      fetchPrescriptions();

      toast.success(
        "Prescription Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Prescription"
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
        <h1>Prescriptions</h1>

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
                ? "Update Prescription"
                : "Add Prescription"}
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
                type="text"
                className="form-control"
                placeholder="Medicine Name"
                value={medicineName}
                onChange={(e) =>
                  setMedicineName(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Dosage"
                value={dosage}
                onChange={(e) =>
                  setDosage(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Instructions"
                value={instructions}
                onChange={(e) =>
                  setInstructions(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={savePrescription}
              >
                {editingId
                  ? "Update Prescription"
                  : "Add Prescription"}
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
          <h3>Prescription List</h3>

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
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Instructions</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {prescriptions
                .filter((prescription) =>
                  prescription.patient_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((prescription) => (
                  <tr key={prescription.id}>
                    <td>{prescription.id}</td>
                    <td>{prescription.patient_name}</td>
                    <td>{prescription.doctor_name}</td>
                    <td>{prescription.medicine_name}</td>
                    <td>{prescription.dosage}</td>
                    <td>{prescription.instructions}</td>

                    <td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editPrescription(
            prescription
          )
        }
      >
        Edit
      </button>


  <button
    className="btn btn-danger btn-sm"
    onClick={() =>
      deletePrescription(
        prescription.id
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

          {prescriptions.length === 0 && (
            <p>No prescriptions found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Prescriptions;