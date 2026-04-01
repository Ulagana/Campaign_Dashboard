import React, { useState } from 'react';

const LookalikeModal = ({ isOpen, onClose, onSelect }) => {
  const [hasLeads, setHasLeads] = useState(true);
  const [selectedList, setSelectedList] = useState('founder');

  if (!isOpen) return null;

  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Lookalikes</h2>
            <p className="modal-subtitle">Select a lookalike list for this campaign</p>
          </div>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body" style={{ minHeight: '200px', display: 'flex', flexDirection: 'column' }}>
          
          {hasLeads ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div 
                style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  border: `1px solid ${selectedList === 'founder' ? 'var(--primary-color)' : 'var(--border-color)'}`, 
                  borderRadius: '8px', padding: '16px', cursor: 'pointer',
                  backgroundColor: selectedList === 'founder' ? '#f0f4ff' : 'transparent'
                }}
                onClick={() => setSelectedList('founder')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                  <span style={{ fontWeight: 500, color: 'var(--text-dark)' }}>Founder
                    <span style={{ color: 'var(--text-gray)', fontWeight: 400, marginLeft: '8px' }}>(1000+ Users in the List)</span>
                  </span>
                </div>
                <input type="checkbox" checked={selectedList === 'founder'} readOnly style={{ accentColor: 'var(--primary-color)', width: '16px', height: '16px'}} />
              </div>

              <div 
                style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  border: `1px solid ${selectedList === 'tech' ? 'var(--primary-color)' : 'var(--border-color)'}`, 
                  borderRadius: '8px', padding: '16px', cursor: 'pointer',
                  backgroundColor: selectedList === 'tech' ? '#f0f4ff' : 'transparent'
                }}
                onClick={() => setSelectedList('tech')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                  <span style={{ fontWeight: 500, color: 'var(--text-dark)' }}>Tech Profiles
                    <span style={{ color: 'var(--text-gray)', fontWeight: 400, marginLeft: '8px' }}>(1000+ Users in the List)</span>
                  </span>
                </div>
                <input type="checkbox" checked={selectedList === 'tech'} readOnly style={{ accentColor: 'var(--primary-color)', width: '16px', height: '16px'}} />
              </div>

              <div style={{ textAlign: 'right', marginTop: '8px' }}>
                <button 
                  style={{ background: 'none', border: 'none', color: 'var(--primary-color)', fontWeight: 500, cursor: 'pointer', fontSize: '0.9rem' }}
                  onClick={() => setHasLeads(false)} // Toggle demo
                >
                  Add New
                </button>
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px 0' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-dark)' }}>You don't have any leads</h3>
              <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '20px' }}>Create a lead list to start running campaigns</p>
              <button 
                className="btn-primary" 
                style={{ padding: '10px 24px' }}
                onClick={() => setHasLeads(true)} // Toggle back
              >
                Create a List
              </button>
            </div>
          )}
        </div>
        
        {hasLeads && (
          <div className="modal-footer">
            <button className="btn-secondary" onClick={onClose} style={{ border: 'none', backgroundColor: 'var(--bg-e2e8f0)', color: 'var(--text-dark)' }}>Cancel</button>
            <button className="btn-primary" onClick={() => onSelect(selectedList)}>Select List</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LookalikeModal;
