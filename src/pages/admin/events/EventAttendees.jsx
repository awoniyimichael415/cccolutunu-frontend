import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function EventAttendees() {
  const { id } = useParams();
  const [attendees, setAttendees] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/events/${id}/attendees`
      );
      setAttendees(res.data);
    };

    load();
  }, [id]);

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">Event Attendees</h1>

      <div className="bg-white shadow p-6 rounded">
        {attendees.length === 0 ? (
          <p>No attendees yet.</p>
        ) : (
          <ul className="space-y-2">
            {attendees.map((a) => (
              <li key={a._id} className="border p-3 rounded">
                <strong>{a.name}</strong>  
                <br />
                <span className="text-gray-600">{a.email}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
