import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { ChatPage } from "./pages/ChatPage.jsx";
import { ConsultationsPage } from "./pages/ConsultationsPage.jsx";
import { ConsultationReportPage } from "./pages/ConsultationReportPage.jsx";
import { CaseReportPage } from "./pages/CaseReportPage.jsx";
import { DecisionPage } from "./pages/DecisionPage.jsx";
import { BookConsultationPage } from "./pages/BookConsultationPage.jsx";
import { ProfilePage } from "./pages/ProfilePage.jsx";
import { DoctorDashboardPage } from "./pages/DoctorDashboardPage.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { SignupPage } from "./pages/SignupPage.jsx";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage.jsx";
import { DoctorLoginPage } from "./pages/DoctorLoginPage.jsx";
import { DoctorSignupPage } from "./pages/DoctorSignupPage.jsx";
import { DoctorChatsPage } from "./pages/DoctorChatsPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/doctor-chats" element={<DoctorChatsPage />} />
        <Route path="/consultations" element={<ConsultationsPage />} />
        <Route path="/consultations/:caseId" element={<ConsultationReportPage />} />
        <Route path="/book" element={<BookConsultationPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/doctor" element={<DoctorDashboardPage />} />
        <Route path="/case-report" element={<CaseReportPage />} />
        <Route path="/decision/:severity" element={<DecisionPage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/doctor-login" element={<DoctorLoginPage />} />
      <Route path="/doctor-signup" element={<DoctorSignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}


