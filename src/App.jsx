import { Navigate, Route, Routes } from "react-router-dom";
import CreditPage from "./pages/CreditPage";
import FieldMapPage from "./pages/FieldMapPage";
import HomePage from "./pages/HomePage";
import QuizPage from "./pages/QuizPage";
import ResourcesPage from "./pages/ResourcesPage";
import RoadmapPage from "./pages/RoadmapPage";
import SyllabusPage from "./pages/SyllabusPage";
import VaultPage from "./pages/VaultPage";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/syllabus" element={<SyllabusPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/vault" element={<VaultPage />} />
            <Route path="/field-map" element={<FieldMapPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/credit" element={<CreditPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
