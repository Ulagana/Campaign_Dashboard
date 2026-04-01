import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import DashboardContent from './components/DashboardContent';
import AdvanceCampaign from './components/AdvanceCampaign';
import AllCampaignsList from './components/AllCampaignsList';
import CampaignDashboard from './components/CampaignDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Topbar />
          <div style={{ flex: 1, overflowY: 'auto', backgroundColor: 'var(--bg-color)' }}>
             <Routes>
               <Route path="/" element={<Navigate to="/dashboard" replace />} />
               <Route path="/dashboard" element={<DashboardContent />} />
               <Route path="/campaigns" element={<AllCampaignsList />} />
               <Route path="/advance-campaign" element={<AdvanceCampaign />} />
               <Route path="/campaign-detail" element={<CampaignDashboard />} />
             </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
