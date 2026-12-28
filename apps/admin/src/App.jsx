import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout & Route Guards
import AdminLayout from "./layouts/AdminLayout";
import {
  ProtectedAdminRoute,
  ProtectedRoute,
} from "./components/auth/ProtectedRoute";

// Home & Legacy User Portal Pages (temporarily preserved until website migration)
import Home from "./pages/home";
import ViewBooks from "./pages/ViewBooks";
import ViewPooja from "./pages/ViewPooja";
import SinglePooja from "./pages/SinglePooja";
import FullPanchang from "./pages/FullPanchang";
import AboutUs from "./pages/AboutUs";
import GiftPooja from "./pages/GiftPooja";
import ContactUs from "./pages/ContactUs";
import TrackBooking from "./pages/TrackBooking";
import AddMantra from "./pages/AddMantra";
import ManageInquiries from "./pages/ManageInquiries";

// Samagri List Module Components
import {
  AddSamagriList,
  SamagriLists,
  SingleSamagriList,
} from "./pages/SamagriListModule";

// Auth & User Profile Pages
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import ChangePassword from "./pages/ChangePassword";
import MyProfile from "./pages/MyProfile";
import MyBookings from "./pages/MyBookings";
import { ClientSamagriLists } from "./pages/ClientSamagriLists";
import { ClientSingleSamagriList } from "./pages/ClientSingleSamagriList";

// Admin Sub-Pages
import DashboardHome from "./pages/DashboardHome";
import AddPoojaCategory from "./pages/AddPoojaCategory";
import AddSamagriItem from "./pages/AddSamagriItem";
import AddPanditji from "./pages/AddPanditji";
import AddBook from "./pages/AddBook";
import AddQuantityType from "./pages/AddQuantityType";
import AddPooja from "./pages/AddPooja";
import AdminBookings from "./pages/AdminBookings";
import ManageSamagriList from "./pages/ManageSamagriList";
import ManageUsers from "./pages/ManageUsers";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= LEGACY PUBLIC PORTAL ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/view-book" element={<ViewBooks />} />
        <Route path="/view-pooja" element={<ViewPooja />} />
        <Route path="/pooja/:id" element={<SinglePooja />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/gift-pooja" element={<GiftPooja />} />
        <Route path="/full-panchang" element={<FullPanchang />} />
        <Route path="/track-booking" element={<TrackBooking />} />
        <Route path="/samagri-list" element={<ClientSamagriLists />} />
        <Route path="/samagri-page" element={<ClientSingleSamagriList />} />
        <Route path="/samagri-lists" element={<SamagriLists />} />
        <Route path="/samagri-list/:id" element={<SingleSamagriList />} />

        {/* ================= AUTHENTICATION & PROFILE ROUTES ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-profile"
          element={
            <ProtectedRoute>
              <MyProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        {/* ================= PROTECTED ADMIN DASHBOARD ROUTES ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<DashboardHome />} />

          {/* Normalized lowercase kebab-case routes */}
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="inquiries" element={<ManageInquiries />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="pooja-categories" element={<AddPoojaCategory />} />
          <Route path="poojas" element={<AddPooja />} />
          <Route path="samagri-items" element={<AddSamagriItem />} />
          <Route path="quantity-types" element={<AddQuantityType />} />
          <Route path="manage-samagri" element={<ManageSamagriList />} />
          <Route path="mantras" element={<AddMantra />} />
          <Route path="books" element={<AddBook />} />
          <Route path="pandits" element={<AddPanditji />} />

          {/* Backwards-compatible aliases */}
          <Route path="admin-bookings" element={<Navigate to="/admin/bookings" replace />} />
          <Route path="Admin-bookings" element={<Navigate to="/admin/bookings" replace />} />
          <Route path="Admin-Bookings" element={<Navigate to="/admin/bookings" replace />} />
          <Route path="manage-inquiries" element={<Navigate to="/admin/inquiries" replace />} />
          <Route path="manage-Inquiries" element={<Navigate to="/admin/inquiries" replace />} />
          <Route path="contacts" element={<Navigate to="/admin/inquiries" replace />} />
          <Route path="manage-users" element={<Navigate to="/admin/users" replace />} />
          <Route path="add-pooja-category" element={<Navigate to="/admin/pooja-categories" replace />} />
          <Route path="add-pooja" element={<Navigate to="/admin/poojas" replace />} />
          <Route path="add-samagri-item" element={<Navigate to="/admin/samagri-items" replace />} />
          <Route path="add-qt-type" element={<Navigate to="/admin/quantity-types" replace />} />
          <Route path="add-mantra" element={<Navigate to="/admin/mantras" replace />} />
          <Route path="Add-mantra" element={<Navigate to="/admin/mantras" replace />} />
          <Route path="add-book" element={<Navigate to="/admin/books" replace />} />
          <Route path="add-panditji" element={<Navigate to="/admin/pandits" replace />} />
          <Route path="add-samagri-list" element={<AddSamagriList />} />
          <Route path="samagri-list" element={<AddSamagriList />} />
          <Route path="samagri-lists" element={<SamagriLists />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
