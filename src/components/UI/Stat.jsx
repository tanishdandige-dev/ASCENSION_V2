export default function Stat({ title, value }) {
  return (
    <div className="stat">

      <p className="stat-title">
        {title}
      </p>

      <h2 className="stat-value">
        {String(value).padStart(2, "0")}
      </h2>

    </div>
  );
}