import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Topbar = () => {
  const navigate = useNavigate();

  const location = useLocation();
  
  let subpage = null;
  if (location.pathname === '/advance-campaign') subpage = 'Advance Campaign';
  else if (location.pathname === '/campaign-detail') subpage = 'Tech Founder';

  return (
    <div className="topbar">
      <div className="breadcrumbs" style={{ fontSize: '1rem' }}>
        <span onClick={() => navigate('/campaigns')} style={{ color: 'var(--primary-color)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
           Campaign
        </span>
        {subpage && (
          <>
            <span style={{ color: 'var(--text-light)', margin: '0 8px' }}>&gt;</span>
            <span className="current" style={{ color: 'var(--text-dark)' }}>{subpage}</span>
          </>
        )}
      </div>

      <div className="topbar-user">
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>John Doe</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>Admin</div>
        </div>
        <div className="user-avatar" style={{ width: '32px', height: '32px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
