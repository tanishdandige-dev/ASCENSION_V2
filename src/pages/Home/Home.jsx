import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Container from "../../components/layout/Container";
import Stat from "../../components/ui/Stat";
import MissionCard from "../../components/ui/MissionCard";
import ProgressBar from "../../components/ui/ProgressBar";
import { getGreeting } from "../../utils/greeting";
import useAscension from "../../hooks/useAscension";

export default function Home({ enterSystem }) {

const {
  missions,
  xp,
  level,
  rank,
  maxXp,
  toggleMission,
  resetProgress,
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
            <Stat title="XP" value={`${xp} / 500`} />
          </div>
          <ProgressBar
            value={xp}
           max={maxXp}
           />
<p className="xp-percentage">
  {Math.round((xp / maxXp) * 100)}% Complete
</p>
          <div className="divider"></div>

          <Button onClick={enterSystem}>

  INITIALIZE

</Button>
<button
  className="reset-button"
  onClick={resetProgress}
>
  RESET PROGRESS
</button>
        </div>
      </Card>
    </Container>
  );
}