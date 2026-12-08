import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminThemes from './pages/AdminThemes';
import InvitationEditor from './pages/InvitationEditor';
import AdminSettings from './pages/AdminSettings';
import PublicInvitation from './pages/PublicInvitation';
import { getToken } from './utils/api';

function RequireAdmin({ children }) {
  const token = getToken();
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default root goes directly to Admin Dashboard / Login */}
        <Route path="/" element={<Navigate to="/admin" replace />} />

        {/* Admin Auth */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminDashboard />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/themes"
          element={
            <RequireAdmin>
              <AdminThemes />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/create"
          element={
            <RequireAdmin>
              <InvitationEditor />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/edit/:id"
          element={
            <RequireAdmin>
              <InvitationEditor />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <RequireAdmin>
              <AdminSettings />
            </RequireAdmin>
          }
        />

        {/* Public Shareable Wedding Invitation Link */}
        <Route path="/u/:slug" element={<PublicInvitation />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
