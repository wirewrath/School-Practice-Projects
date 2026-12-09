export default function GuestList({ guests }) {
  if (guests.length === 0) {
    return <p>No RSVPs yet</p>;
  }

  return (
    <ul>
      {guests.map((guest) => (
        <li key={guest.id}>
          {guest.name} — {guest.attendance}
        </li>
      ))}
    </ul>
  );
}