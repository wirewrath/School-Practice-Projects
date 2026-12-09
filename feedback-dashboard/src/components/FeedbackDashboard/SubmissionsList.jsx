export default function SubmissionsList({ submissions }) {
  return (
    <ul>
      {submissions.map((submission) => (
        <li key={submission.id}>
          {submission.name} ({submission.rating}/5) - {submission.comment}
        </li>
      ))}
    </ul>
  );
}