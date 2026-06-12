import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await API.get("/patients");
      setPatients(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addPatient = async () => {
    try {
      if (editingId) {
        await API.put(`/patients/${editingId}`, {
          full_name: fullName,
          age: Number(age),
          gender,
          phone,
          address,
        });

        setEditingId(null);
      } else {
        await API.post("/patients", {
          full_name: fullName,
          age: Number(age),
          gender,
          phone,
          address,
        });
      }

      setFullName("");
      setAge("");
      setGender("");
      setPhone("");
      setAddress("");

      fetchPatients();

     toast.success("Patient Saved Successfully");
    } catch (error) {
      console.log(error);

      if (error.response) {
      toast.error(JSON.stringify(error.response.data));
      } else {
       toast.error("Failed to Save Patient");
      }
    }
  };

  const exportExcel = () => {
  const worksheet = XLSX.utils.json_to_sheet(
    patients.map((patient) => ({
      ID: patient.id,
      Name: patient.full_name,
      Age: patient.age,
      Gender: patient.gender,
      Phone: patient.phone,
      Address: patient.address,
    }))
  );

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Patients"
  );

  const excelBuffer = XLSX.write(
    workbook,
    {
      bookType: "xlsx",
      type: "array",
    }
  );

  const data = new Blob(
    [excelBuffer],
    {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }
  );

  saveAs(data, "patients-report.xlsx");
};

  const deletePatient = async (id) => {
    try {
      await API.delete(`/patients/${id}`);

      fetchPatients();

     toast.success("Patient Deleted Successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to Delete Patient");
    }
  };

  const editPatient = (patient) => {
    setEditingId(patient.id);

    setFullName(patient.full_name);
    setAge(patient.age);
    setGender(patient.gender);
    setPhone(patient.phone);
    setAddress(patient.address);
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
        <h1>Patients Management</h1>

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
                ? "Update Patient"
                : "Add Patient"}
            </h3>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
                }
              />

              <input
                type="number"
                className="form-control"
                placeholder="Age"
                value={age}
                onChange={(e) =>
                  setAge(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Gender"
                value={gender}
                onChange={(e) =>
                  setGender(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Phone"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Address"
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={addPatient}
              >
                {editingId
                  ? "Update Patient"
                  : "Add Patient"}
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
         <div className="d-flex justify-content-between align-items-center">
             <h3>Patient List</h3>

          <button
          className="btn btn-success"
          onClick={exportExcel}
        >
          Export Excel
        </button>
        </div>


          <div className="mb-3 mt-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search Patient by Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
      />
        </div>

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
             {patients
  .filter((patient) =>
    patient.full_name
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  .map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.full_name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.address}</td>

                  <td>
                    {isAdmin && (
                      <>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() =>
                            editPatient(patient)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deletePatient(patient.id)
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

          {patients.length === 0 && (
            <p>No patients found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Patients;