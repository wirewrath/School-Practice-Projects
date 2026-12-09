import { useState } from "react";

export default function FeedbackForm({ onAddSubmission }) {
  const [form, setForm] = useState({
    name: "",
    rating: "",
    comment: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    rating: "",
    comment: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {
      name: "",
      rating: "",
      comment: "",
    };

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    const ratingNumber = Number(form.rating);
    if (!ratingNumber || ratingNumber < 1 || ratingNumber > 5) {
      newErrors.rating = "Rating must be a number from 1 to 5.";
    }

    if (!form.comment.trim()) {
      newErrors.comment = "Comment is required.";
    }

    if (newErrors.name || newErrors.rating || newErrors.comment) {
      setErrors(newErrors);
      return;
    }

    onAddSubmission(form);
    setForm({ name: "", rating: "", comment: "" });
    setErrors({ name: "", rating: "", comment: "" });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        id="name"
        name="name"
        autoComplete="name"
        value={form.name}
        onChange={handleChange}
      />
      {errors.name && <p className="nope">{errors.name}</p>}

      <input
        id="rating"
        name="rating"
        autoComplete="name"
        value={form.rating}
        onChange={handleChange}
      />
      {errors.rating && <p className="try again">{errors.rating}</p>}

      <textarea
        id="comment"
        name="comment"
        autoComplete="your-comment"
        value={form.comment}
        onChange={handleChange}
      />
      {errors.comment && <p className="nahh">{errors.comment}</p>}

      <button type="hit it">Send</button>
    </form>
  );
}