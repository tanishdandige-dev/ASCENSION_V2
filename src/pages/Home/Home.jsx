import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Container from "../../components/layout/Container";
import Stat from "../../components/ui/Stat";
import MissionCard from "../../components/ui/MissionCard";

import { getGreeting } from "../../utils/greeting";
import useAscension from "../../hooks/useAscension";

export default function Home() {

  const {
    missions,
    xp,
    level,
    rank,
    toggleMission,
  } = useAscension();

  return (
    <Container>
      <Card>
        <div className="hero">

          <div className="logo">▲</div>

          <h1>ASCENSION</h1>

          <p className="tagline">
            Human Evolution Operating System
          </p>

          <div className="divider"></div>

          <h2>{getGreeting()}</h2>

          <h3>Tanish</h3>

          <div className="stats">
            <Stat title="LEVEL" value={level} />
            <Stat title="RANK" value={rank} />
            <Stat title="XP" value={`${xp} / 100`} />
          </div>

          <div className="divider"></div>

          <h2>Today's Missions</h2>

          <div className="missions">

            {missions.map((mission) => (

              <MissionCard
                key={mission.id}
                id={mission.id}
                title={mission.title}
                xp={mission.xp}
                completed={mission.completed}
                onToggle={toggleMission}
              />

            ))}

          </div>

          <Button>
            ENTER SYSTEM
          </Button>

        </div>
      </Card>
    </Container>
  );
}