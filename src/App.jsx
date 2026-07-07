import { useState } from "react";
import Home from "./pages/Home/Home";
import Dashboard from "./pages/Dashboard/Dashboard";

export default function App() {

  const [enteredSystem, setEnteredSystem] = useState(false);

  return enteredSystem ? (
    <Dashboard />
  ) : (
    <Home enterSystem={() => setEnteredSystem(true)} />
  );

}