import { useState, useEffect } from "react";
import initialMissions from "../data/missions";

const XP_PER_LEVEL = 500;

function getRank(level) {
  if (level >= 25) return "Legend";
  if (level >= 20) return "Master";
  if (level >= 15) return "Elite";
  if (level >= 10) return "Veteran";
  if (level >= 5) return "Explorer";
  return "Civilian";
}

export default function useAscension() {

  const saved = JSON.parse(localStorage.getItem("ascension"));

  const [missions, setMissions] = useState(
    saved?.missions || initialMissions
  );

  const [xp, setXp] = useState(saved?.xp || 0);

  const [level, setLevel] = useState(saved?.level || 1);

  useEffect(() => {

    localStorage.setItem(
      "ascension",
      JSON.stringify({
        missions,
        xp,
        level,
      })
    );

  }, [missions, xp, level]);

  function toggleMission(id) {

    setMissions((prev) =>
      prev.map((mission) => {

        if (mission.id !== id) return mission;

        let newXp = xp;

        if (!mission.completed) {
          newXp += mission.xp;
        } else {
          newXp -= mission.xp;
        }

        newXp = Math.max(0, newXp);

        let newLevel = level;

        while (newXp >= XP_PER_LEVEL) {
          newXp -= XP_PER_LEVEL;
          newLevel++;
        }

        setXp(newXp);
        setLevel(newLevel);

        return {
          ...mission,
          completed: !mission.completed,
        };

      })
    );

  }

  function resetProgress() {

    localStorage.removeItem("ascension");

    setMissions(initialMissions);

    setXp(0);

    setLevel(1);

  }

  return {

    missions,

    xp,

    level,

    rank: getRank(level),

    maxXp: XP_PER_LEVEL,

    toggleMission,

    resetProgress,

  };

}