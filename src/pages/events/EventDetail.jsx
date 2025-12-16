// src/pages/events/EventDetail.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

/**
 * Public Event detail + registration form
 * - Fetches event: GET /events/:id
 * - Creates ticket: tries POST /events/:id/register, falls back to POST /tickets
 * - On success navigates to /ticket-success with ticket data in location.state
 */

export default function EventDetail(){
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", quantity: 1 });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(()=>{
    (async ()=>{
      try {
        const res = await axios.get(`/events/${id}`);
        setEvent(res.data);
      } catch (err) {
        console.error("Failed to load event", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const payload = {
      name: form.fullName,
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      quantity: form.quantity || 1
    };

    // Try likely endpoints in order. This makes the frontend resilient to small backend path differences.
    const tryEndpoints = [
      { method: "post", url: `/events/${id}/register` },
      { method: "post", url: `/events/${id}/tickets` },
      { method: "post", url: `/tickets` },
      { method: "post", url: `/events/${id}/register-ticket` },
    ];

    let created = null;
    for (const ep of tryEndpoints) {
      try {
        const res = await axios[ep.method](ep.url, payload);
        // Expect the backend to return ticket info or a success object containing ticket
        created = res.data;
        break;
      } catch (err) {
        // if 404/405 or not implemented, try next. For validation errors, stop and show message.
        if (err?.response?.status >= 400 && err?.response?.status < 500 && err?.response?.data?.message) {
          // show validation error but continue trying if it's 404/405 specifically
          if (err.response.status === 404 || err.response.status === 405) {
            // try next
            continue;
          }
          setError(err.response.data.message);
          console.error("Registration error:", err.response.data);
          break;
        }
        // other errors -> continue to try other endpoints
        console.warn("Tried endpoint", ep.url, "and it failed:", err?.response?.status || err);
      }
    }

    setSubmitting(false);

    if (!created) {
      if (!error) setError("Registration failed. Please try again or contact admin.");
      return;
    }

    /**
     * Backend may return:
     * - created.ticket or created.ticketCode
     * - created.data or created
     *
     * We'll pass the returned object to the success page via navigation state.
     */
    navigate("/ticket-success", { state: { ticket: created, event } });
  };

  if (loading) return <div className="p-6 text-center text-gray-500">Loading event...</div>;
  if (!event) return <div className="p-6 text-center text-red-500">Event not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-6 rounded-xl2 shadow-soft">
        <div className="md:flex gap-6">
          {event.bannerImage || event.bannerUrl ? (
            <img src={event.bannerImage || event.bannerUrl} alt={event.title} className="w-full md:w-72 h-48 object-cover rounded-md mb-4 md:mb-0"/>
          ) : null}

          <div className="flex-1">
            <h1 className="text-2xl font-bold text-celestial-700">{event.title}</h1>
            <div className="text-sm text-gray-500 mt-1">{new Date(event.date).toDateString()} {event.time ? `• ${event.time}` : null}</div>
            <div className="text-sm text-gray-600 mt-3">{event.venue}</div>

            <p className="mt-4 text-gray-700 whitespace-pre-wrap">{event.description}</p>

            <div className="mt-4 flex gap-3">
              <div className="text-sm text-gray-600">Category: <span className="font-medium text-celestial-700">{event.category}</span></div>
              {event.capacity && <div className="text-sm text-gray-600">Capacity: <span className="font-medium">{event.capacity}</span></div>}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{opacity:0}} animate={{opacity:1}} className="bg-white p-6 rounded-xl2 shadow-soft">
        <h2 className="text-lg font-semibold text-celestial-700">Register / Book Ticket</h2>
        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input required placeholder="Full name" value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} className="input input-bordered"/>
          <input required type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="input input-bordered"/>
          <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} className="input input-bordered"/>
          <input type="number" min="1" placeholder="Quantity" value={form.quantity} onChange={e=>setForm({...form, quantity:Number(e.target.value)})} className="input input-bordered"/>
          <div className="md:col-span-2 flex items-center justify-between gap-3">
            <div className="text-sm text-gray-500">
              By registering you will receive a ticket code which can be used for check-in.
            </div>
            <div className="flex gap-2">
              <button type="button" className="px-4 py-2 bg-white border rounded-md" onClick={()=>{ setForm({ fullName: "", email: "", phone: "", quantity: 1 }); setError(""); }}>
                Reset
              </button>
              <button type="submit" disabled={submitting} className="px-4 py-2 bg-celestial-500 text-white rounded-md">
                {submitting ? "Registering..." : "Register & Get Ticket"}
              </button>
            </div>
          </div>

          {error && <div className="md:col-span-2 text-sm text-red-600">{error}</div>}
        </form>
      </motion.div>
    </div>
  );
}
