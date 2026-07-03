export default function MissionCard({

  id,

  title,

  xp,

  completed,

  onToggle,

}) {

  return (

    <div className="mission-card">

      <div className="mission-left">

        <input

          type="checkbox"

          checked={completed}

          onChange={() => onToggle(id)}

        />

        <span>{title}</span>

      </div>

      <strong>

        +{xp} XP

      </strong>

    </div>

  );

}