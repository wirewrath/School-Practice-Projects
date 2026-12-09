import { useState } from "react";
import FeedbackForm from "./FeedbackForm";
import SubmissionsList from "./SubmissionsList";

export default function FeedbackDashboard() {
  const [submissions, setSubmissions] = useState([]);

  return (
    <div>
      <FeedbackForm
        onAddSubmission={(newSubmission) =>
          setSubmissions((prev) => [
            ...prev,
            { ...newSubmission, id: crypto.randomUUID() },
          ])
        }
      />
      <SubmissionsList submissions={submissions} />
    </div>
  );
}