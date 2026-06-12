import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function AuditLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await API.get("/audit-logs");
      setLogs(response.data);
    } catch (error) {
      console.log(error);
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
        <h1>Audit Logs</h1>

        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>System Activity Logs</h3>

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Action</th>
                <th>Username</th>
                <th>Timestamp</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td>{log.id}</td>
                  <td>{log.action}</td>
                  <td>{log.username}</td>
                  <td>{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {logs.length === 0 && (
            <p>No audit logs found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuditLogs;