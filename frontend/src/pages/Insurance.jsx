import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Insurance() {
  const [insurances, setInsurances] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [providerName, setProviderName] = useState("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [coverageAmount, setCoverageAmount] = useState("");
  const [status, setStatus] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchInsurance();
  }, []);

  const fetchInsurance = async () => {
    try {
      const response = await API.get("/insurance");
      setInsurances(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveInsurance = async () => {
    try {
      const insuranceData = {
        patient_name: patientName,
        provider_name: providerName,
        policy_number: policyNumber,
        coverage_amount: Number(coverageAmount),
        status,
      };

      if (editingId) {
        await API.put(
          `/insurance/${editingId}`,
          insuranceData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/insurance",
          insuranceData
        );
      }

      setPatientName("");
      setProviderName("");
      setPolicyNumber("");
      setCoverageAmount("");
      setStatus("");

      fetchInsurance();

      toast.success(
        "Insurance Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Insurance"
      );
    }
  };

  const editInsurance = (insurance) => {
    setEditingId(insurance.id);

    setPatientName(insurance.patient_name);
    setProviderName(insurance.provider_name);
    setPolicyNumber(insurance.policy_number);
    setCoverageAmount(insurance.coverage_amount);
    setStatus(insurance.status);
  };

  const deleteInsurance = async (id) => {
    try {
      await API.delete(`/insurance/${id}`);

      fetchInsurance();

      toast.success(
        "Insurance Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Insurance"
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
        <h1>Insurance Management</h1>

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
                ? "Update Insurance"
                : "Add Insurance"}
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
                placeholder="Provider Name"
                value={providerName}
                onChange={(e) =>
                  setProviderName(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Policy Number"
                value={policyNumber}
                onChange={(e) =>
                  setPolicyNumber(e.target.value)
                }
              />

              <input
                type="number"
                className="form-control"
                placeholder="Coverage Amount"
                value={coverageAmount}
                onChange={(e) =>
                  setCoverageAmount(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveInsurance}
              >
                {editingId
                  ? "Update Insurance"
                  : "Add Insurance"}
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
          <h3>Insurance List</h3>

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
                <th>Provider</th>
                <th>Policy No</th>
                <th>Coverage</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {insurances
                .filter((insurance) =>
                  insurance.patient_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((insurance) => (
                  <tr key={insurance.id}>
                    <td>{insurance.id}</td>
                    <td>{insurance.patient_name}</td>
                    <td>{insurance.provider_name}</td>
                    <td>{insurance.policy_number}</td>
                    <td>
                      ₹{insurance.coverage_amount}
                    </td>
                    <td>{insurance.status}</td>

                    <td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editInsurance(
            insurance
          )
        }
      >
        Edit
      </button>


  <button
    className="btn btn-danger btn-sm"
    onClick={() =>
      deleteInsurance(
        insurance.id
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
        </div>
      </div>
    </div>
  );
}

export default Insurance;