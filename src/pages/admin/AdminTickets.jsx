import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminTickets(){
  const [eventId, setEventId] = useState("");
  const [tickets, setTickets] = useState([]);
  const [events, setEvents] = useState([]);

  const loadEvents = async ()=> { const r = await api.getEvents(); setEvents(r.data); };
  useEffect(()=>{ loadEvents() },[]);

  const loadTickets = async ()=> {
    if(!eventId) return;
    const r = await api.getEventTickets(eventId);
    setTickets(r.data);
  };

  useEffect(()=>{ loadTickets() },[eventId]);

  const checkIn = async (code) => {
    try { await api.checkInTicket(code); alert("Checked in"); loadTickets(); } catch(e){ alert("Check-in failed") }
  };

  return (
    <div>
      <h3 className="text-lg font-bold">Event Tickets</h3>
      <div className="bg-white p-4 rounded-xl2 shadow-soft">
        <select value={eventId} onChange={e=>setEventId(e.target.value)} className="input input-bordered">
          <option value="">Select event</option>
          {events.map(ev=> <option value={ev._id} key={ev._id}>{ev.title} — {new Date(ev.date).toLocaleDateString()}</option>)}
        </select>
        <div className="mt-4 grid gap-2">
          {tickets.map(t => (
            <div key={t._id} className="flex justify-between items-center bg-gray-50 p-3 rounded">
              <div>
                <div className="font-semibold">{t.user?.fullName || t.user}</div>
                <div className="text-xs text-gray-500">{t.ticketCode}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>checkIn(t.ticketCode)} className="btn btn-primary">Check-in</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
