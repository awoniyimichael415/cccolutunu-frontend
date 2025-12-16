import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function EventsList() {
  const [events, setEvents] = useState([]);

  const loadEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events");
      setEvents(res.data);
    } catch (err) {
      console.error("Error loading events:", err);
    }
  };

  const deleteEvent = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`);
      loadEvents();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-blue-700">Events</h1>

        <Link
          to="/admin/events/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Create Event
        </Link>
      </div>

      <div className="bg-white shadow p-6 rounded-lg">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2">Title</th>
              <th className="py-2">Date</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr key={event._id} className="border-b">
                <td className="py-2">{event.title}</td>
                <td>{new Date(event.date).toLocaleDateString()}</td>

                <td>
                  <Link
                    to={`/admin/events/edit/${event._id}`}
                    className="text-blue-600 mr-4"
                  >
                    Edit
                  </Link>

                  <Link
                    to={`/admin/events/${event._id}/attendees`}
                    className="text-green-600 mr-4"
                  >
                    Attendees
                  </Link>

                  <button
                    onClick={() => deleteEvent(event._id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
