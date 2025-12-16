// src/pages/events/TicketSuccess.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Displays ticket code and QR.
 * Expects navigation state: { ticket, event }
 * - ticket: object (whatever server returned)
 * If state is absent, allows entering ticket code to display QR using the Google Charts QR API,
 * or directs user to contact admin.
 */

export default function TicketSuccess(){
  const loc = useLocation();
  const navigate = useNavigate();
  const { ticket, event } = loc.state || {};

  // try to extract a ticketCode/string from various shapes
  const getCode = (t) => {
    if (!t) return null;
    if (typeof t === "string") return t;
    if (t.ticketCode) return t.ticketCode;
    if (t.code) return t.code;
    if (t.reference) return t.reference;
    if (t.data && t.data.ticketCode) return t.data.ticketCode;
    if (t.ticket && t.ticket.code) return t.ticket.code;
    return null;
  };

  const code = getCode(ticket);

  const qrUrl = code ? `https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=${encodeURIComponent(code)}` : null;

  if (!ticket) {
    return (
      <div className="max-w-lg mx-auto p-6 space-y-4 text-center">
        <h2 className="text-xl font-bold text-celestial-700">Ticket</h2>
        <p className="text-gray-600">We couldn't find ticket data. If you just registered, please check your email for the ticket code or return to the events list.</p>
        <div className="flex justify-center gap-2">
          <button onClick={()=>navigate("/events")} className="px-4 py-2 bg-white border rounded-md">Back to Events</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <div className="bg-white p-6 rounded-xl2 shadow-soft text-center">
        <h2 className="text-lg font-bold text-celestial-700">Registration Successful</h2>
        {event && <div className="text-sm text-gray-600 mt-1">{event.title}</div>}
        <p className="mt-3 text-gray-700">Keep this ticket code safe — present it at the venue for check-in.</p>

        {code ? (
          <>
            <div className="mt-4">
              <div className="font-mono bg-gray-50 inline-block px-4 py-2 rounded-md text-sm">{code}</div>
            </div>

            <div className="mt-4">
              <img src={qrUrl} alt="Ticket QR" className="mx-auto w-48 h-48"/>
            </div>

            <div className="mt-4 flex gap-2 justify-center">
              <a href={qrUrl} download={`ticket_${code}.png`} className="px-4 py-2 bg-celestial-500 text-white rounded-md">Download QR</a>
              <button onClick={()=>navigate("/events")} className="px-4 py-2 bg-white border rounded-md">Back to Events</button>
            </div>
          </>
        ) : (
          <div className="mt-4 text-sm text-yellow-800">Ticket created but no ticket code found in response. Check your email for confirmation or contact admin.</div>
        )}
      </div>
    </div>
  );
}
