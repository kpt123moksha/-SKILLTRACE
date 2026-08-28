import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Trainees from "./pages/Trainees";
import SkillPassport from "./pages/SkillPassport";
import FollowUpManager from "./pages/FollowUpManager";
import AIIntelligence from "./pages/AIIntelligence";
import EmploymentOutcomes from "./pages/EmploymentOutcomes";
import ImpactAnalytics from "./pages/ImpactAnalytics";
import InterventionCenter from "./pages/InterventionCenter";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/trainees" element={<Trainees />} />

        <Route path="/trainee/:id" element={<SkillPassport />} />

        <Route path="/follow-ups" element={<FollowUpManager />} />

        <Route
          path="/ai-intelligence"
          element={<AIIntelligence />}
        />

        <Route
          path="/employment"
          element={<EmploymentOutcomes />}
        />

        <Route
          path="/analytics"
          element={<ImpactAnalytics />}
        />
        <Route
           path="/interventions"
           element={<InterventionCenter />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;