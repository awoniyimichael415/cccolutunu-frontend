import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// ========== FRONTEND PAGES ==========
import Home from "./pages/Home";
import Announcements from "./pages/Announcements";
import AnnouncementDetail from "./pages/AnnouncementDetail";
import Events from "./pages/Events";
import SubmitPrayer from "./pages/prayer/SubmitPrayer";
import PrayerRequests from "./pages/prayer/PrayerRequests";
import EventDetail from "./pages/events/EventDetail";
import TicketSuccess from "./pages/events/TicketSuccess";
import Media from "./pages/Media";
import Give from "./pages/Give";
import Livestream from "./pages/Livestream";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Testimonies from "./pages/Testimonies";
import Groups from "./pages/Groups";
import GroupDetail from "./pages/GroupDetail";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Contact from "./pages/Contact";

// ========== RESOURCE ==========
import Resources from "./pages/Resources";
import Hymns from "./pages/resources/Hymns";
import Rules from "./pages/resources/Rules";
import Studies from "./pages/resources/Studies";
import ResourceDetail from "./pages/resources/ResourceDetail";

// ========== SHARED ==========
import Header from "./components/Header";
import Footer from "./components/Footer";
import DesktopLayout from "./layouts/DesktopLayout";
import MobileLayout from "./layouts/MobileLayout";
import useDeviceType from "./utils/useDeviceType";

// ========== ADMIN ==========
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/auth/AdminLogin";
import AdminRoute from "./utils/AdminRoute";

// admin modules
import AdminAnnouncements from "./pages/admin/announcements/AdminAnnouncements";
import AdminEvents from "./pages/admin/events/AdminEvents";
import AdminEditEvent from "./pages/admin/events/AdminEditEvent";
import AdminSermons from "./pages/admin/sermons/AdminSermons";
import AdminAddSermon from "./pages/admin/sermons/AdminAddSermon";
import AdminEditSermon from "./pages/admin/sermons/AdminEditSermon";

import AdminGallery from "./pages/admin/gallery/AdminGallery";
import AdminAddPhoto from "./pages/admin/gallery/AdminAddPhoto";
import AdminEditPhoto from "./pages/admin/gallery/AdminEditPhoto";

import AdminLivestream from "./pages/admin/livestream/AdminLivestream";
import AdminDonations from "./pages/admin/donations/AdminDonations";
import AdminPrayer from "./pages/admin/prayer/AdminPrayer";
import AdminTestimonies from "./pages/admin/testimonies/AdminTestimonies";
import AdminGroups from "./pages/admin/groups/AdminGroups";
import AdminMembers from "./pages/admin/members/AdminMembers";
import AdminResourceCenter from "./pages/admin/resource/AdminResourceCenter";
import AdminSettings from "./pages/admin/settings/AdminSettings";
import AdminUsers from "./pages/admin/users/AdminUsers";
import AdminUserAdd from "./pages/admin/users/AdminUserAdd";
import AdminUserEdit from "./pages/admin/users/AdminUserEdit";

export default function App() {
  const device = useDeviceType();
  const Layout = device === "desktop" ? DesktopLayout : MobileLayout;

  const isAdmin = window.location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-gray-50">

      {!isAdmin && <Header />}

      {!isAdmin ? (
        <Layout>
          <Routes>
            {/* FRONTEND ROUTES */}
            <Route path="/" element={<Home />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/announcements/:id" element={<AnnouncementDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/ticket-success" element={<TicketSuccess />} />
            <Route path="/media" element={<Media />} />
            <Route path="/give" element={<Give />} />
            <Route path="/livestream" element={<Livestream />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/testimonies" element={<Testimonies />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/groups/:id" element={<GroupDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/hymns" element={<Hymns />} />
            <Route path="/resources/rules" element={<Rules />} />
            <Route path="/resources/studies" element={<Studies />} />
            <Route path="/resources/view/:id" element={<ResourceDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/prayer/submit" element={<SubmitPrayer />} />
            <Route path="/prayer/requests" element={<PrayerRequests />} />
          </Routes>
        </Layout>
      ) : (
        <Routes>

          {/* not protected */}
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* PROTECTED ADMIN */}
          <Route path="/admin" element={<AdminRoute><AdminLayout><AdminDashboard /></AdminLayout></AdminRoute>} />

          <Route path="/admin/announcements" element={<AdminRoute><AdminLayout><AdminAnnouncements /></AdminLayout></AdminRoute>} />

          <Route path="/admin/events" element={<AdminRoute><AdminLayout><AdminEvents /></AdminLayout></AdminRoute>} />
          <Route path="/admin/events/edit/:id" element={<AdminRoute><AdminLayout><AdminEditEvent /></AdminLayout></AdminRoute>} />

          {/* SERMONS */}
          <Route path="/admin/sermons" element={<AdminRoute><AdminLayout><AdminSermons /></AdminLayout></AdminRoute>} />
          <Route path="/admin/sermons/add" element={<AdminRoute><AdminLayout><AdminAddSermon /></AdminLayout></AdminRoute>} />
          <Route path="/admin/sermons/edit/:id" element={<AdminRoute><AdminLayout><AdminEditSermon /></AdminLayout></AdminRoute>} />

          {/* GALLERY */}
          <Route path="/admin/gallery" element={<AdminRoute><AdminLayout><AdminGallery /></AdminLayout></AdminRoute>} />
          <Route path="/admin/gallery/add" element={<AdminRoute><AdminLayout><AdminAddPhoto /></AdminLayout></AdminRoute>} />
          <Route path="/admin/gallery/edit/:id" element={<AdminRoute><AdminLayout><AdminEditPhoto /></AdminLayout></AdminRoute>} />

          {/* LIVESTREAM */}
          <Route path="/admin/livestream" element={<AdminRoute><AdminLayout><AdminLivestream /></AdminLayout></AdminRoute>} />

          {/* DONATIONS */}
          <Route path="/admin/donations" element={<AdminRoute><AdminLayout><AdminDonations /></AdminLayout></AdminRoute>} />

          {/* PRAYER */}
          <Route path="/admin/prayer" element={<AdminRoute><AdminLayout><AdminPrayer /></AdminLayout></AdminRoute>} />

          {/* TESTIMONIES */}
          <Route path="/admin/testimonies" element={<AdminRoute><AdminLayout><AdminTestimonies /></AdminLayout></AdminRoute>} />

          {/* GROUPS */}
          <Route path="/admin/groups" element={<AdminRoute><AdminLayout><AdminGroups /></AdminLayout></AdminRoute>} />

          {/* MEMBERS */}
          <Route path="/admin/members" element={<AdminRoute><AdminLayout><AdminMembers /></AdminLayout></AdminRoute>} />

          {/* RESOURCE CENTER */}
          <Route path="/admin/resource-center" element={<AdminRoute><AdminLayout><AdminResourceCenter /></AdminLayout></AdminRoute>} />

          {/* SETTINGS */}
          <Route path="/admin/settings" element={<AdminRoute><AdminLayout><AdminSettings /></AdminLayout></AdminRoute>} />

          {/* USERS */}
          <Route path="/admin/users" element={<AdminRoute><AdminLayout><AdminUsers /></AdminLayout></AdminRoute>} />
          <Route path="/admin/users/add" element={<AdminRoute><AdminLayout><AdminUserAdd /></AdminLayout></AdminRoute>} />
          <Route path="/admin/users/edit/:id" element={<AdminRoute><AdminLayout><AdminUserEdit /></AdminLayout></AdminRoute>} />

        </Routes>
      )}

      {!isAdmin && <Footer />}
    </div>
  );
}
