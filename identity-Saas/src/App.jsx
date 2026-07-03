import { Navigate, Route, Routes } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import { Spinner } from "./components/ui"
import AppLayout from "./layouts/AppLayout"
import LoginPage from "./pages/LoginPage"
import ForgotPasswordPage from "./pages/ForgotPasswordPage"
import ResetPasswordPage from "./pages/ResetPasswordPage"
import DashboardPage from "./pages/DashboardPage"
import EmployeesPage from "./pages/EmployeesPage"
import EmployeeDetailPage from "./pages/EmployeeDetailPage"
import WorkInfoPage from "./pages/WorkInfoPage"
import BankDetailsPage from "./pages/BankDetailsPage"
import NotesPage from "./pages/NotesPage"
import TagsPage from "./pages/TagsPage"
import ActionTypesPage from "./pages/ActionTypesPage"
import DisciplinaryActionsPage from "./pages/DisciplinaryActionsPage"
import BonusPointsPage from "./pages/BonusPointsPage"
import PoliciesPage from "./pages/PoliciesPage"
import SettingsPage from "./pages/SettingsPage"
import ProfilePage from "./pages/ProfilePage"
import NotFoundPage from "./pages/NotFoundPage"

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner className="size-8" />
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const { user, loading } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={loading ? null : user ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route
        element={
          <Protected>
            <AppLayout />
          </Protected>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/:id" element={<EmployeeDetailPage />} />
        <Route path="/work-info" element={<WorkInfoPage />} />
        <Route path="/bank-details" element={<BankDetailsPage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/tags" element={<TagsPage />} />
        <Route path="/action-types" element={<ActionTypesPage />} />
        <Route path="/disciplinary-actions" element={<DisciplinaryActionsPage />} />
        <Route path="/bonus-points" element={<BonusPointsPage />} />
        <Route path="/policies" element={<PoliciesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
