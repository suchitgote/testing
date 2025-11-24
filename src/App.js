// ...existing code...
import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import HomePage from "./pages/HomePage";
import DetailsPage from "./pages/DetailsPage";
import { useSelector } from "react-redux";


export default function App() {
  const multiApi = useSelector((state) => state.multiApi);
  console.log("multiApi:", multiApi);

  const [showHome, setShowHome] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="p-4">

      <div className="mb-4 space-x-2">
        <button onClick={() => setShowHome(prev => !prev)}>
          {showHome ? "Hide Home" : "Show Home"}
        </button>
      </div>

      {showHome && <HomePage />}

      <div className="mb-4 space-x-2">

        <button onClick={() => setShowDetails(prev => !prev)}>
          {showDetails ? "Hide Details" : "Show Details"}
        </button>
      </div>

      {showDetails && <DetailsPage />}

    </div>
  );
}