import { BrowserRouter, Routes, Route } from "react-router-dom";
import Departments from "../pages/Departments";
import MedicalRecords from "../pages/MedicalRecords";
import Prescriptions from "../pages/Prescriptions";
import Notifications from "../pages/Notifications";
import LabTests from "../pages/LabTests";
import Insurance from "../pages/Insurance";
import Reviews from "../pages/Reviews";
import EmergencyContacts from "../pages/EmergencyContacts";
import Reports from "../pages/Reports";
import AdminAnalytics from "../pages/AdminAnalytics";
import VideoConsultations from "../pages/VideoConsultations";
import ConsultationNotes from "../pages/ConsultationNotes";
import PatientFeedback from "../pages/PatientFeedback";
import AIAssistant from "../pages/AIAssistant";

import DoctorSlots from "../pages/DoctorSlots";
import EmergencyRequests from "../pages/EmergencyRequests";

import PatientDischarges from "../pages/PatientDischarges";

import CheckIns from "../pages/CheckIns";

import AuditLogs from "../pages/AuditLogs";

import DoctorSchedules from "../pages/DoctorSchedules";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Patients from "../pages/Patients";
import Doctors from "../pages/Doctors";
import Appointments from "../pages/Appointments";
import Billing from "../pages/Billing";

import ProtectedRoute from "../components/ProtectedRoute";
import RoleProtectedRoute from "../components/RoleProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
           path="/ai-assistant"
           element={
        <ProtectedRoute>
        <AIAssistant />
        </ProtectedRoute>
        }
        />

        <Route
           path="/patient-discharges"
           element={
        <RoleProtectedRoute
           allowedRoles={["admin"]}
          >
       <PatientDischarges />
       </RoleProtectedRoute>
       }
      />

        <Route
            path="/consultation-notes"
            element={
        <RoleProtectedRoute
             allowedRoles={["admin"]}
          >
        <ConsultationNotes />
       </RoleProtectedRoute>
        }
       />

       <Route
          path="/emergency-requests"
          element={
      <RoleProtectedRoute
           allowedRoles={[
           "admin",
            "receptionist",
            "patient"
      ]}
    >
      <EmergencyRequests />
    </RoleProtectedRoute>
  }
/>

        <Route
         path="/video-consultations"
         element={
        <ProtectedRoute>
       <VideoConsultations />
       </ProtectedRoute>
       }
      />

        <Route
          path="/patients"
          element={
            <ProtectedRoute>
              <Patients />
            </ProtectedRoute>
          }
        />

        <Route
            path="/patient-feedback"
            element={<PatientFeedback />}
          />

        <Route
         path="/doctor-slots"
         element={
       <ProtectedRoute>
       <DoctorSlots />
       </ProtectedRoute>
  }
         />


         <Route
           path="/check-ins"
           element={
      <ProtectedRoute>
      <CheckIns />
       </ProtectedRoute>
      }
     />

        <Route
           path="/departments"
           element={
       <ProtectedRoute>
       <Departments />
       </ProtectedRoute>
         }
       />

       <Route
          path="/lab-tests"
          element={
       <ProtectedRoute>
       <LabTests />
       </ProtectedRoute>
        }
       />

       <Route
         path="/audit-logs"
         element={
       <ProtectedRoute>
      <AuditLogs />
      </ProtectedRoute>
       }
      />

       <Route
         path="/doctor-schedules"
        element={
      <ProtectedRoute>
      <DoctorSchedules />
      </ProtectedRoute>
          }
        />


       <Route
          path="/emergency-contacts"
          element={
      <ProtectedRoute>
      <EmergencyContacts />
      </ProtectedRoute>
        }
      />

      <Route
          path="/reports"
         element={
    <ProtectedRoute>
    <Reports />
    </ProtectedRoute>
  }
/>

       <Route
             path="/admin-analytics"
             element={
       <RoleProtectedRoute
             allowedRoles={["admin"]}
         >
       <AdminAnalytics />
      </RoleProtectedRoute>
         }
       />


       <Route
          path="/notifications"
          element={
       <ProtectedRoute>
       <Notifications />
       </ProtectedRoute>
       }
      />

       <Route
          path="/prescriptions"
          element={
       <ProtectedRoute>
       <Prescriptions />
      </ProtectedRoute>
       }
       />

       <Route
          path="/insurance"
          element={
       <ProtectedRoute>
      <Insurance />
      </ProtectedRoute>
       }
      />

      <Route
         path="/reviews"
         element={
     <ProtectedRoute>
    <Reviews />
    </ProtectedRoute>
        }
      />

        <Route
          path="/doctors"
          element={
            <RoleProtectedRoute
              allowedRoles={["admin", "receptionist"]}
            >
              <Doctors />
            </RoleProtectedRoute>
          }
        />


        <Route
           path="/medical-records"
           element={
        <ProtectedRoute>
        <MedicalRecords />
        </ProtectedRoute>
      }
         />

        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/billing"
          element={
            <RoleProtectedRoute
              allowedRoles={["admin"]}
            >
              <Billing />
            </RoleProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;