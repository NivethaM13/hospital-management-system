import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function LabTests() {
  const [labTests, setLabTests] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [testName, setTestName] = useState("");
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("");
  const [testDate, setTestDate] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchLabTests();
  }, []);

  const fetchLabTests = async () => {
    try {
      const response = await API.get("/lab-tests");
      setLabTests(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveLabTest = async () => {
    try {
      const labTestData = {
        patient_name: patientName,
        test_name: testName,
        result,
        status,
        test_date: testDate,
      };

      if (editingId) {
        await API.put(
          `/lab-tests/${editingId}`,
          labTestData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/lab-tests",
          labTestData
        );
      }

      setPatientName("");
      setTestName("");
      setResult("");
      setStatus("");
      setTestDate("");

      fetchLabTests();

      toast.success(
        "Lab Test Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Lab Test"
      );
    }
  };

  const editLabTest = (test) => {
    setEditingId(test.id);

    setPatientName(test.patient_name);
    setTestName(test.test_name);
    setResult(test.result);
    setStatus(test.status);
    setTestDate(test.test_date);
  };

  const deleteLabTest = async (id) => {
    try {
      await API.delete(`/lab-tests/${id}`);

      fetchLabTests();

      toast.success(
        "Lab Test Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Lab Test"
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
        <h1>Lab Tests</h1>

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
                ? "Update Lab Test"
                : "Add Lab Test"}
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
                placeholder="Test Name"
                value={testName}
                onChange={(e) =>
                  setTestName(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Result"
                value={result}
                onChange={(e) =>
                  setResult(e.target.value)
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

              <input
                type="date"
                className="form-control"
                value={testDate}
                onChange={(e) =>
                  setTestDate(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveLabTest}
              >
                {editingId
                  ? "Update Lab Test"
                  : "Add Lab Test"}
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
          <h3>Lab Test List</h3>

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
                <th>Test</th>
                <th>Result</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {labTests
                .filter((test) =>
                  test.patient_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((test) => (
                  <tr key={test.id}>
                    <td>{test.id}</td>
                    <td>{test.patient_name}</td>
                    <td>{test.test_name}</td>
                    <td>{test.result}</td>
                    <td>{test.status}</td>
                    <td>{test.test_date}</td>

                   <td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editLabTest(test)
        }
      >
        Edit
      </button>

```
  <button
    className="btn btn-danger btn-sm"
    onClick={() =>
      deleteLabTest(test.id)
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

export default LabTests;