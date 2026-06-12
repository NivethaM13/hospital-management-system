import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await API.get("/departments");
      setDepartments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveDepartment = async () => {
    try {
      const departmentData = {
        name,
        description,
      };

      if (editingId) {
        await API.put(
          `/departments/${editingId}`,
          departmentData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/departments",
          departmentData
        );
      }

      setName("");
      setDescription("");

      fetchDepartments();

      toast.success(
        "Department Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Department"
      );
    }
  };

  const editDepartment = (department) => {
    setEditingId(department.id);
    setName(department.name);
    setDescription(department.description);
  };

  const deleteDepartment = async (id) => {
    try {
      await API.delete(`/departments/${id}`);

      fetchDepartments();

      toast.success(
        "Department Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Department"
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
        <h1>Departments Management</h1>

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
                ? "Update Department"
                : "Add Department"}
            </h3>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <input
                type="text"
                className="form-control"
                placeholder="Department Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveDepartment}
              >
                {editingId
                  ? "Update Department"
                  : "Add Department"}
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
          <h3>Department List</h3>

          <input
            type="text"
            className="form-control mt-3"
            placeholder="Search Department"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {departments
                .filter((department) =>
                  department.name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((department) => (
                  <tr key={department.id}>
                    <td>{department.id}</td>
                    <td>{department.name}</td>
                    <td>{department.description}</td>

                    <td>
                      {isAdmin && (
                        <>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() =>
                              editDepartment(
                                department
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              deleteDepartment(
                                department.id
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

export default Departments;