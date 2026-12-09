import { useState } from "react";

export default function RsvpForm({ onAddGuest }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attendance: "attending",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedName) {
      newErrors.name = "Name is required";
    }

    if (!trimmedEmail) {
      newErrors.email = "Email is required";
    } else if (!trimmedEmail.includes("@")) {
      newErrors.email = "Email must contain @";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAddGuest({
      name: trimmedName,
      email: trimmedEmail,
      attendance: formData.attendance,
      notes: formData.notes.trim(),
    });

    setFormData({
      name: "",
      email: "",
      attendance: "attending",
      notes: "",
    });
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="attendance">Attendance</label>
        <select
          id="attendance"
          name="attendance"
          value={formData.attendance}
          onChange={handleChange}
        >
          <option value="attending">Attending</option>
          <option value="maybe">Maybe</option>
          <option value="not attending">Not attending</option>
        </select>
      </div>

      <div>
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Submit RSVP</button>
    </form>
  );
}