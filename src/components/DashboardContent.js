import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SelectWorkflowModal from './SelectWorkflowModal';

const DashboardContent = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNext = (workflowType) => {
    setIsModalOpen(false);
    if (workflowType === 'advanced') {
      navigate('/advance-campaign');
    }
  };

  return (
    <div className="content-area" style={{ padding: '0 24px 24px' }}>
      <div className="campaign-container">
        <div className="toolbar">
          <select className="select-box">
            <option>All</option>
            <option>Active</option>
            <option>Draft</option>
          </select>
          <div style={{ position: 'relative' }}>
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: '12px', top: '12px' }}>
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
             </svg>
             <input type="text" className="search-box" placeholder="Search" style={{ paddingLeft: '36px' }} />
          </div>
        </div>

        <div className="empty-state">
          {/* Simple representation of the empty state image */}
          <div style={{ position: 'relative', width: '350px', height: '360px', marginBottom: '20px' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: '40px', top: '20px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius: '16px', opacity: 0.5 }}></div>
            <div style={{ position: 'absolute', left: '40px', right: '40px', bottom: '60px', top: '40px', backgroundColor: '#cbd5e0', borderRadius: '12px', opacity: 0.7 }}></div>
            <div style={{ position: 'absolute', left: '60px', right: '60px', bottom: '80px', top: '60px', backgroundColor: 'var(--primary-color)', borderRadius: '8px', opacity: 0.8 }}></div>
            
            {/* Folder and character abstraction */}
             <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontSize: '100px', lineHeight: 1 }}>📂</div>
                <div style={{ fontSize: '40px', position: 'absolute', zIndex: 10, top: '-20px', left: '-20px' }}>🤷</div>
                <div style={{ fontSize: '30px', fontWeight: 'bold', color: 'white', position: 'absolute', right: '-10px', bottom: '10px' }}>?</div>
             </div>
          </div>
          
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            New Campaign
          </button>
        </div>
      </div>

      <SelectWorkflowModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onNext={handleNext} 
      />
    </div>
  );
};

export default DashboardContent;
