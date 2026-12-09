import { useState } from "react";
import RsvpForm from "./RsvpForm";
import GuestList from "./GuestList";

export default function EventDashboard() {
  const [guests, setGuests] = useState([]);

  function handleAddGuest(guestData) {
    setGuests((prevGuests) => [
      ...prevGuests,
      {
        id: crypto.randomUUID(),
        ...guestData,
      },
    ]);
  }

  return (
    <div>
      <h1>Event RSVP Dashboard</h1>
      <RsvpForm onAddGuest={handleAddGuest} />
      <GuestList guests={guests} />
    </div>
  );
}