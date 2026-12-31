import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";
import { ProtectedAdminRoute } from "./components/auth/ProtectedRoute";

// Auth Pages
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";

// Active Admin Pages (backed by live apps/api endpoints)
import DashboardHome from "./pages/DashboardHome";
import AdminBookings from "./pages/AdminBookings";
import ManageInquiries from "./pages/ManageInquiries";
import ManageUsers from "./pages/ManageUsers";
import AddPoojaCategory from "./pages/AddPoojaCategory";
import AddPooja from "./pages/AddPooja";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root defaults cleanly to the protected Admin Dashboard */}
        <Route path="/" element={<Navigate to="/admin" replace />} />

        {/* Admin Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="inquiries" element={<ManageInquiries />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="pooja-categories" element={<AddPoojaCategory />} />
          <Route path="poojas" element={<AddPooja />} />

          {/* Backwards-compatible aliases */}
          <Route path="admin-bookings" element={<Navigate to="/admin/bookings" replace />} />
          <Route path="manage-inquiries" element={<Navigate to="/admin/inquiries" replace />} />
          <Route path="contacts" element={<Navigate to="/admin/inquiries" replace />} />
          <Route path="manage-users" element={<Navigate to="/admin/users" replace />} />
          <Route path="add-pooja-category" element={<Navigate to="/admin/pooja-categories" replace />} />
          <Route path="add-pooja" element={<Navigate to="/admin/poojas" replace />} />
        </Route>

        {/* Catch-all redirects to Admin */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
