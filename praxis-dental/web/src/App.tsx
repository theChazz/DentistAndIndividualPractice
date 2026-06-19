import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { RequireAuth } from './auth/RequireAuth';
import { canAccess, landingPathFor, type Area } from './auth/permissions';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Diary } from './pages/Diary';
import { Patients } from './pages/Patients';
import { PatientRecord } from './pages/PatientRecord';
import { Payment } from './pages/Payment';
import { Messages } from './pages/Messages';
import { Reports } from './pages/Reports';
import { Setup } from './pages/Setup';
import { ComingSoon } from './pages/ComingSoon';
import { NoAccess } from './pages/NoAccess';
import './App.css';

/**
 * Route-level RBAC guard. If the signed-in role can't access `area`, send them
 * to the route their role *can* use (or /no-access if they have nowhere).
 * Mirrors the server-side matrix in auth/permissions.ts.
 */
function RequireArea({ area, children }: { area: Area; children: ReactNode }) {
  const { user } = useAuth();
  if (!canAccess(user?.role, area)) {
    return <Navigate to={landingPathFor(user?.role)} replace />;
  }
  return <>{children}</>;
}

/** Index redirect — drop each role on the first area they're allowed. */
function LandingRedirect() {
  const { user } = useAuth();
  return <Navigate to={landingPathFor(user?.role)} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <RequireAuth>
                <Layout />
              </RequireAuth>
            }
          >
            <Route index element={<LandingRedirect />} />
            <Route path="/no-access" element={<NoAccess />} />
            <Route
              path="/dashboard"
              element={
                <RequireArea area="dashboard">
                  <Dashboard />
                </RequireArea>
              }
            />
            <Route
              path="/diary"
              element={
                <RequireArea area="diary">
                  <Diary />
                </RequireArea>
              }
            />
            <Route
              path="/patients"
              element={
                <RequireArea area="patients">
                  <Patients />
                </RequireArea>
              }
            />
            <Route
              path="/patients/:id"
              element={
                <RequireArea area="patients">
                  <PatientRecord />
                </RequireArea>
              }
            />
            <Route
              path="/payments"
              element={
                <RequireArea area="payments">
                  <Payment />
                </RequireArea>
              }
            />
            <Route
              path="/payments/:invoiceId"
              element={
                <RequireArea area="payments">
                  <Payment />
                </RequireArea>
              }
            />
            <Route
              path="/messages"
              element={
                <RequireArea area="messages">
                  <Messages />
                </RequireArea>
              }
            />
            <Route
              path="/reports"
              element={
                <RequireArea area="reports">
                  <Reports />
                </RequireArea>
              }
            />
            <Route
              path="/setup"
              element={
                <RequireArea area="settings">
                  <Setup />
                </RequireArea>
              }
            />
            <Route
              path="/recalls"
              element={
                <RequireArea area="diary">
                  <ComingSoon
                    title="Recalls"
                    blurb="Patients due for their 6-month check-up and hygiene visits, ready to nudge over WhatsApp."
                  />
                </RequireArea>
              }
            />
            <Route
              path="/claims"
              element={
                <RequireArea area="claims">
                  <ComingSoon
                    title="Claims"
                    blurb="Medical-aid submissions, short-paid follow-ups and resubmissions — SADA & ICD-10."
                  />
                </RequireArea>
              }
            />
          </Route>
          <Route path="*" element={<LandingRedirect />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
