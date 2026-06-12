import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [contactName, setContactName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await API.get("/emergency-contacts");
      setContacts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveContact = async () => {
    try {
      const contactData = {
        patient_name: patientName,
        contact_name: contactName,
        relationship,
        phone_number: phoneNumber,
      };

      if (editingId) {
        await API.put(
          `/emergency-contacts/${editingId}`,
          contactData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/emergency-contacts",
          contactData
        );
      }

      setPatientName("");
      setContactName("");
      setRelationship("");
      setPhoneNumber("");

      fetchContacts();

      toast.success(
        "Emergency Contact Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Emergency Contact"
      );
    }
  };

  const editContact = (contact) => {
    setEditingId(contact.id);

    setPatientName(contact.patient_name);
    setContactName(contact.contact_name);
    setRelationship(contact.relationship);
    setPhoneNumber(contact.phone_number);
  };

  const deleteContact = async (id) => {
    try {
      await API.delete(`/emergency-contacts/${id}`);

      fetchContacts();

      toast.success(
        "Emergency Contact Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Emergency Contact"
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
        <h1>Emergency Contacts</h1>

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
                ? "Update Contact"
                : "Add Contact"}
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
                placeholder="Contact Name"
                value={contactName}
                onChange={(e) =>
                  setContactName(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Relationship"
                value={relationship}
                onChange={(e) =>
                  setRelationship(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveContact}
              >
                {editingId
                  ? "Update Contact"
                  : "Add Contact"}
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
          <h3>Emergency Contact List</h3>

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
                <th>Contact</th>
                <th>Relationship</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {contacts
                .filter((contact) =>
                  contact.patient_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((contact) => (
                  <tr key={contact.id}>
                    <td>{contact.id}</td>
                    <td>{contact.patient_name}</td>
                    <td>{contact.contact_name}</td>
                    <td>{contact.relationship}</td>
                    <td>{contact.phone_number}</td>
<td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editContact(contact)
        }
      >
        Edit
      </button>


  <button
    className="btn btn-danger btn-sm"
    onClick={() =>
      deleteContact(contact.id)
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

export default EmergencyContacts;