import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatCard from "../../components/dashboard/StatCard";

export default function Dashboard() {

  return (

    <DashboardLayout>

      <DashboardHeader />

      <div className="stats-grid">

        <StatCard
          title="LEVEL"
          value="01"
        />

        <StatCard
          title="RANK"
          value="Civilian"
        />

        <StatCard
          title="XP"
          value="40 / 500"
        />

        <StatCard
          title="STREAK"
          value="07"
        />

      </div>

    </DashboardLayout>

  );

}