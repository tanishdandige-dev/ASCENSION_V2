import { useState } from "react";
import initialMissions from "../data/missions";

export default function useAscension() {

  const [missions, setMissions] = useState(initialMissions);

  const [xp, setXp] = useState(0);

  const level = 1;

  const rank = "Civilian";

  function toggleMission(id) {

    setMissions((prev) =>
      prev.map((mission) => {

        if (mission.id !== id) return mission;

        if (mission.completed) return mission;

        setXp((current) => current + mission.xp);

        return {
          ...mission,
          completed: true,
        };
      })
    );
  }

  return {

    missions,

    xp,

    level,

    rank,

    toggleMission,

  };

}