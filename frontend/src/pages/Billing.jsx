import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Billing() {
  const [bills, setBills] = useState([]);
  const [search, setSearch] = useState("");

  const [patientName, setPatientName] = useState("");
  const [billDate, setBillDate] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const [editingId, setEditingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const response = await API.get("/bills");
      setBills(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveBill = async () => {
    try {
      const billData = {
        patient_name: patientName,
        bill_date: billDate,
        amount: Number(amount),
        payment_status: paymentStatus,
      };

      if (editingId) {
        await API.put(`/bills/${editingId}`, billData);
        setEditingId(null);
      } else {
        await API.post("/bills", billData);
      }

      setPatientName("");
      setBillDate("");
      setAmount("");
      setPaymentStatus("");

      fetchBills();

      toast.success("Bill Saved Successfully");
    } catch (error) {
      console.log(error);

      if (error.response) {
        toast.error(JSON.stringify(error.response.data));
      } else {
       toast.error("Failed to Save Bill");
      }
    }
  };

  const editBill = (bill) => {
    setEditingId(bill.id);

    setPatientName(bill.patient_name);
    setBillDate(bill.bill_date);
    setAmount(bill.amount);
    setPaymentStatus(bill.payment_status);
  };



  const exportPDF = () => {
  const doc = new jsPDF();

  doc.text("MediCare Plus - Billing Report", 14, 15);

  autoTable(doc, {
    startY: 25,
    head: [
      [
        "ID",
        "Patient Name",
        "Bill Date",
        "Amount",
        "Payment Status",
      ],
    ],
    body: bills.map((bill) => [
      bill.id,
      bill.patient_name,
      bill.bill_date,
      bill.amount,
      bill.payment_status,
    ]),
  });

  doc.save("billing-report.pdf");
};

  const deleteBill = async (id) => {
    try {
      await API.delete(`/bills/${id}`);

      fetchBills();

      toast.success("Bill Deleted Successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to Delete Bill");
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
        <h1>Billing Management</h1>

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
              {editingId ? "Update Bill" : "Add Bill"}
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
                type="date"
                className="form-control"
                value={billDate}
                onChange={(e) =>
                  setBillDate(e.target.value)
                }
              />

              <input
                type="number"
                className="form-control"
                placeholder="Amount"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value)
                }
              />

              <input
                type="text"
                className="form-control"
                placeholder="Payment Status"
                value={paymentStatus}
                onChange={(e) =>
                  setPaymentStatus(e.target.value)
                }
              />

              <button
                className="btn btn-primary"
                onClick={saveBill}
              >
                {editingId
                  ? "Update Bill"
                  : "Add Bill"}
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
         <h3>Bill List</h3>

     <button
         className="btn btn-success"
         onClick={exportPDF}
      >
          Export PDF
    </button>
    </div>

          <div className="mb-3 mt-3">
         <input
          type="text"
          className="form-control"
          placeholder="Search Patient Name or Payment Status"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
         />
       </div>

          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient Name</th>
                <th>Bill Date</th>
                <th>Amount</th>
                <th>Payment Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {bills
             .filter(
           (bill) =>
      bill.patient_name
           .toLowerCase()
           .includes(search.toLowerCase()) ||
      bill.payment_status
           .toLowerCase()
           .includes(search.toLowerCase())
       )
      .map((bill) => (
                <tr key={bill.id}>
                  <td>{bill.id}</td>
                  <td>{bill.patient_name}</td>
                  <td>{bill.bill_date}</td>
                  <td>₹{bill.amount}</td>
                  <td>{bill.payment_status}</td>

                  <td>
                    {isAdmin && (
                      <>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() =>
                            editBill(bill)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteBill(bill.id)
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

          {bills.length === 0 && (
            <p>No bills found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Billing;