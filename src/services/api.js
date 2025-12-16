// src/services/api.js (replace/extend)
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const instance = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 20000
});

const api = {
  instance,
  setToken(token){
    if(token) instance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    else delete instance.defaults.headers.common["Authorization"];
  },

  // Auth
  login(email, password){ return instance.post("/auth/login", { email, password }); },
  register(body){ return instance.post("/auth/register", body); },
  getProfile(){ return instance.get("/auth/profile"); },
  // Admin users (requires adminOnly)
  getUsers(){ return instance.get("/auth/users"); },

  // Announcements
  getAnnouncements(){ return instance.get("/announcements"); },
  createAnnouncement(data){ return instance.post("/announcements", data); },
  updateAnnouncement(id, data){ return instance.put(`/announcements/${id}`, data); },
  deleteAnnouncement(id){ return instance.delete(`/announcements/${id}`); },

  // Events
  getEvents(q=""){ return instance.get(`/events${q}`); },
  createEvent(data){ return instance.post("/events", data); },
  updateEvent(id, data){ return instance.put(`/events/${id}`, data); },
  deleteEvent(id){ return instance.delete(`/events/${id}`); },

  // Media (file uploads use multipart/form-data)
  getMedia(q=""){ return instance.get(`/media${q}`); },
  createMedia(formData){ return instance.post("/media", formData, { headers: { "Content-Type": "multipart/form-data" } }); },
  updateMedia(id, formData){ return instance.put(`/media/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }); },
  deleteMedia(id){ return instance.delete(`/media/${id}`); },
  approveMedia(id){ return instance.post(`/media/${id}/approve`); },

  // Testimonies (admin)
  getPendingTestimonies(q=""){ return instance.get(`/testimonies/admin/pending${q}`); },
  approveTestimony(id){ return instance.post(`/testimonies/${id}/approve`); },
  rejectTestimony(id, reason){ return instance.post(`/testimonies/${id}/reject`, { reason }); },
  deleteTestimony(id){ return instance.delete(`/testimonies/${id}`); },

  // Prayer Requests (admin)
  getPrayerRequests(q=""){ return instance.get(`/prayers${q}`); },
  updatePrayerStatus(id, body){ return instance.put(`/prayers/${id}/status`, body); },
  deletePrayer(id){ return instance.delete(`/prayers/${id}`); },

  // Members
  getMembers(q=""){ return instance.get(`/members${q}`); },
  exportMembersCsv(){ return instance.get("/members/export/csv", { responseType: "blob" }); },
  addBaptism(userId, body){ return instance.post(`/members/${userId}/baptism`, body); },
  addSacrament(userId, body){ return instance.post(`/members/${userId}/sacrament`, body); },

  // Donations
  getDonations(q=""){ return instance.get(`/donations${q}`); },

  // Groups
  getGroups(q=""){ return instance.get(`/groups${q}`); },
  createGroup(formData){ return instance.post("/groups", formData, { headers: { "Content-Type": "multipart/form-data" } }); },
  updateGroup(id, formData){ return instance.put(`/groups/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }); },
  deleteGroup(id){ return instance.delete(`/groups/${id}`); },
  getGroupJoinRequests(id){ return instance.get(`/groups/${id}/requests`); },
  approveJoinRequest(groupId, userId){ return instance.post(`/groups/requests/${userId}/approve`); },
  rejectJoinRequest(groupId, userId){ return instance.post(`/groups/requests/${userId}/reject`); },

  // Tickets (admin)
  getEventTickets(eventId){ return instance.get(`/tickets/event/${eventId}`); },
  checkInTicket(code){ return instance.post(`/tickets/checkin/${code}`); },

  // Generic file download helpers: if response is blob, frontend can generate file
};

export default api;
