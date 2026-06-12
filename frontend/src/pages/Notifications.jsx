import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [notificationType, setNotificationType] = useState("");
  const [status, setStatus] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await API.get("/notifications");
      setNotifications(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveNotification = async () => {
    try {
      const notificationData = {
        recipient_name: recipientName,
        message,
        notification_type: notificationType,
        status,
      };

      if (editingId) {
        await API.put(
          `/notifications/${editingId}`,
          notificationData
        );
        setEditingId(null);
      } else {
        await API.post(
          "/notifications",
          notificationData
        );
      }

      setRecipientName("");
      setMessage("");
      setNotificationType("");
      setStatus("");

      fetchNotifications();

      toast.success(
        "Notification Saved Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Save Notification"
      );
    }
  };

  const editNotification = (notification) => {
    setEditingId(notification.id);

    setRecipientName(notification.recipient_name);
    setMessage(notification.message);
    setNotificationType(notification.notification_type);
    setStatus(notification.status);
  };

  const deleteNotification = async (id) => {
    try {
      await API.delete(`/notifications/${id}`);

      fetchNotifications();

      toast.success(
        "Notification Deleted Successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to Delete Notification"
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
        <h1>Notifications</h1>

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
                ? "Update Notification"
                : "Add Notification"}
            </h3>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <input
                type="text"
                className="form-control"
                placeholder="Recipient Name"
                value={recipientName}
                onChange={(e) =>
                  setRecipientName(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Message"
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Notification Type"
                value={notificationType}
                onChange={(e) =>
                  setNotificationType(e.target.value)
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
                onClick={saveNotification}
              >
                {editingId
                  ? "Update Notification"
                  : "Add Notification"}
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
          <h3>Notification List</h3>

          <input
            type="text"
            className="form-control mt-3"
            placeholder="Search Recipient"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Recipient</th>
                <th>Message</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {notifications
                .filter((notification) =>
                  notification.recipient_name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((notification) => (
                  <tr key={notification.id}>
                    <td>{notification.id}</td>
                    <td>{notification.recipient_name}</td>
                    <td>{notification.message}</td>
                    <td>{notification.notification_type}</td>
                    <td>{notification.status}</td>
<td>
  {isAdmin && (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          editNotification(notification)
        }
      >
        Edit
      </button>


  <button
    className="btn btn-danger btn-sm"
    onClick={() =>
      deleteNotification(notification.id)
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

export default Notifications;