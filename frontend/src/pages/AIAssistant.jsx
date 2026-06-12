import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function AIAssistant() {
  const [symptom, setSymptom] = useState("");
  const [question, setQuestion] = useState("");

  const [result, setResult] = useState(null);
  const [faqResult, setFaqResult] = useState(null);
  const [faqs, setFaqs] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const role = user?.role || "";

  const [faqForm, setFaqForm] = useState({
    question: "",
    answer: "",
  });

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    try {
      const response = await API.get(
        "/ai-faqs/"
      );

      setFaqs(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleFAQChange = (e) => {
    setFaqForm({
      ...faqForm,
      [e.target.name]: e.target.value,
    });
  };

  const createFAQ = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await API.post(
        "/ai-faqs/",
        faqForm,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("FAQ Added Successfully");

      setFaqForm({
        question: "",
        answer: "",
      });

      loadFAQs();

    } catch (error) {
      console.log(error);
      alert("Failed to add FAQ");
    }
  };

  const deleteFAQ = async (id) => {
  try {
    const token =
      localStorage.getItem("token");

    await API.delete(
      `/ai-faqs/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("FAQ Deleted Successfully");

    loadFAQs();

  } catch (error) {
    console.log(error);
    alert("Delete Failed");
  }
};

  const getGuidance = async () => {
    try {
      const ai = await API.get(
        `/ai-assistant?symptom=${symptom}`
      );

      const appointment = await API.get(
        `/appointment-recommendation?symptom=${symptom}`
      );

      const doctor = await API.get(
        `/doctor-suggestion?symptom=${symptom}`
      );

      const medication = await API.get(
        `/medication-assistance?symptom=${symptom}`
      );

      setResult({
        ...ai.data,
        appointment:
          appointment.data.recommendation,
        doctor:
          doctor.data.recommended_doctor,
        medication:
          medication.data.medication_guidance,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const getFAQ = async () => {
    try {
      const response = await API.get(
        `/health-faq?question=${question}`
      );

      setFaqResult(response.data);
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
          width: "100%",
          padding: "30px",
          background: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <h2>AI Health Assistant</h2>

        <div className="card shadow p-4 mt-4">
          <h4>Symptom Checker</h4>

          <input
            className="form-control mt-3"
            placeholder="Enter symptom"
            value={symptom}
            onChange={(e) =>
              setSymptom(e.target.value)
            }
          />

          <button
            className="btn btn-primary mt-3"
            onClick={getGuidance}
          >
            Get Guidance
          </button>

          {result && (
            <div className="mt-4">
              <h5>Advice</h5>
              <p>{result.advice}</p>

              <h5>Severity</h5>
              <p>{result.severity}</p>

              <h5>Recommended Doctor</h5>
              <p>{result.doctor}</p>

              <h5>Appointment Recommendation</h5>
              <p>{result.appointment}</p>

              <h5>Medication Guidance</h5>
              <p>{result.medication}</p>
            </div>
          )}
        </div>

        <div className="card shadow p-4 mt-4">
          <h4>Health FAQ</h4>

          <input
            className="form-control mt-3"
            placeholder="Ask a health question"
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
          />

          <button
            className="btn btn-success mt-3"
            onClick={getFAQ}
          >
            Ask
          </button>

          {faqResult && (
            <div className="mt-4">
              <h5>Answer</h5>
              <p>{faqResult.answer}</p>
            </div>
          )}
        </div>

        <div className="card shadow p-4 mt-4">
          <h4>FAQ Management</h4>

          {role === "admin" && (
            <div className="mb-4">
              <input
                className="form-control mb-2"
                placeholder="Question"
                name="question"
                value={faqForm.question}
                onChange={handleFAQChange}
              />

              <textarea
                className="form-control mb-2"
                placeholder="Answer"
                name="answer"
                value={faqForm.answer}
                onChange={handleFAQChange}
              />

              <button
                className="btn btn-primary"
                onClick={createFAQ}
              >
                Add FAQ
              </button>
            </div>
          )}

          <table className="table table-bordered mt-3">
            <thead>
              <tr>
                <th>ID</th>
                <th>Question</th>
                <th>Answer</th>
                {role === "admin" && (
                 <th>Actions</th>
                 )}
              </tr>
            </thead>

            <tbody>
              {faqs.map((faq) => (
                <tr key={faq.id}>
                  <td>{faq.id}</td>
                  <td>{faq.question}</td>
                  <td>{faq.answer}</td>
                  {role === "admin" && (
             <td>
            <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
               deleteFAQ(faq.id)
            } 
           >
            Delete
          </button>
            </td>
          )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default AIAssistant;