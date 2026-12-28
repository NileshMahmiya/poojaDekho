import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layout
import AdminLayout from "./layouts/AdminLayout";

// Home & User Portal Pages
import Home from "./pages/Home";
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
        {/* ================= USER PORTAL ROUTES ================= */}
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
        

        {/* Samagri Lists for Devotees */}
        <Route path="/samagri-lists" element={<SamagriLists />} />
        <Route path="/samagri-list/:id" element={<SingleSamagriList />} />

        {/* ================= AUTHENTICATION & PROFILE ROUTES ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        {/* ================= ADMIN DASHBOARD PORTAL ROUTES ================= */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="Admin-bookings" element={<AdminBookings />} />
          <Route path="add-pooja-category" element={<AddPoojaCategory />} />
          <Route path="add-samagri-item" element={<AddSamagriItem />} />
          <Route path="add-panditji" element={<AddPanditji />} />
          <Route path="add-book" element={<AddBook />} />
          <Route path="add-qt-type" element={<AddQuantityType />} />
          <Route path="add-pooja" element={<AddPooja />} />
           <Route path="manage-samagri" element={<ManageSamagriList />} />
           <Route path="Add-mantra" element={<AddMantra />} />
             <Route path="manage-users" element={<ManageUsers />} />
              <Route path="manage-Inquiries" element={<ManageInquiries />} />



          {/* Samagri List Admin Routes */}
          <Route path="add-samagri-list" element={<AddSamagriList />} />
          <Route path="samagri-list" element={<AddSamagriList />} />
          <Route path="samagri-lists" element={<SamagriLists />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;