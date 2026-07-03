export default function ProgressBar({ value, max }) {
  const percentage = (value / max) * 100;

  return (
    <div className="progress">
      <div
        className="progress-fill"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}export default function ProgressBar({ value, max }) {
  const percentage = (value / max) * 100;

  return (
    <div className="progress">
      <div
        className="progress-fill"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}