import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TournamentProvider } from './context/TournamentContext';
import { PageLayout } from './components/layout/PageLayout';
import { Overview } from './pages/Overview';
import { TeamFormation } from './pages/TeamFormation';
import { PracticeScheduling } from './pages/PracticeScheduling';
import { BowlingRotation } from './pages/BowlingRotation';
import { GroundAllocation } from './pages/GroundAllocation';
import { TeamCodes } from './pages/TeamCodes';

export const App: React.FC = () => {
  return (
    <TournamentProvider>
      <BrowserRouter>
        <PageLayout>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/teams" element={<TeamFormation />} />
            <Route path="/schedule" element={<PracticeScheduling />} />
            <Route path="/bowling" element={<BowlingRotation />} />
            <Route path="/grounds" element={<GroundAllocation />} />
            <Route path="/team-codes" element={<TeamCodes />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageLayout>
      </BrowserRouter>
    </TournamentProvider>
  );
};

export default App;
