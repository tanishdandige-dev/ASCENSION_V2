export default function MissionCard({

  id,

  title,

  description,

  xp,

  completed,

  onToggle,

}) {

  return (

    <div
      className={`mission-card ${completed ? "completed" : ""}`}
      onClick={() => onToggle(id)}
    >

      <div className="mission-left">

        <div className="mission-checkbox">
          {completed ? "✓" : ""}
        </div>

        <div className="mission-info">

          <h3>{title}</h3>

          <p>{description}</p>

        </div>

      </div>

      <div className="mission-xp">
        +{xp} XP
      </div>

    </div>

  );

}