import React, { useState } from 'react';

const SelectWorkflowModal = ({ isOpen, onClose, onNext }) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState('advanced');

  if (!isOpen) return null;

  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Select Workflow Mode</h2>
            <p className="modal-subtitle">Choose how you want your campaign to behave</p>
          </div>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <div 
            className={`selection-card ${selectedWorkflow === 'advanced' ? 'selected' : ''}`}
            onClick={() => setSelectedWorkflow('advanced')}
          >
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <input 
                type="radio" 
                checked={selectedWorkflow === 'advanced'} 
                readOnly
                style={{ width: '16px', height: '16px', accentColor: 'var(--primary-color)' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600 }}>Advanced Workflow</span>
                <span style={{ backgroundColor: '#e6fffa', color: '#38b2ac', fontSize: '0.7em', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>Recommended</span>
              </div>
              <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '8px' }}>Best for high-volume outreach</p>
              <div style={{ display: 'flex', gap: '16px', color: 'var(--text-light)', fontSize: '0.8rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{width:'6px', height:'6px', borderRadius:'50%', backgroundColor:'currentColor'}}></span> Conditional logic</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{width:'6px', height:'6px', borderRadius:'50%', backgroundColor:'currentColor'}}></span> Multiple paths</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{width:'6px', height:'6px', borderRadius:'50%', backgroundColor:'currentColor'}}></span> More control</span>
              </div>
            </div>
            <div style={{ padding: '8px', backgroundColor: '#f7fafc', borderRadius: '8px', opacity: 0.8 }}>
              {/* Simple illustration representation */}
              <div style={{ width: '40px', height: '30px', border: '1px solid var(--border-color)', borderRadius:'4px', display:'flex', padding:'4px', gap:'4px' }}>
                 <div style={{ width:'8px', height:'8px', backgroundColor:'var(--primary-color)', borderRadius:'2px'}}></div>
                 <div style={{ flex:1, height:'8px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius:'2px'}}></div>
              </div>
            </div>
          </div>

          <div 
            className={`selection-card ${selectedWorkflow === 'standard' ? 'selected' : ''}`}
            onClick={() => setSelectedWorkflow('standard')}
          >
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <input 
                type="radio" 
                checked={selectedWorkflow === 'standard'} 
                readOnly
                style={{ width: '16px', height: '16px', accentColor: 'var(--primary-color)' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600 }}>Standard Workflow</span>
              </div>
              <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '8px' }}>Best for beginners</p>
              <div style={{ display: 'flex', gap: '16px', color: 'var(--text-light)', fontSize: '0.8rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{width:'6px', height:'6px', borderRadius:'50%', backgroundColor:'currentColor'}}></span> Linear steps</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{width:'6px', height:'6px', borderRadius:'50%', backgroundColor:'currentColor'}}></span> No conditions</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{width:'6px', height:'6px', borderRadius:'50%', backgroundColor:'currentColor'}}></span> Easy Setup</span>
              </div>
            </div>
            <div style={{ padding: '8px', backgroundColor: '#f7fafc', borderRadius: '8px', opacity: 0.8 }}>
              {/* Simple illustration representation */}
              <div style={{ width: '40px', height: '30px', border: '1px solid var(--border-color)', borderRadius:'4px', display:'flex', flexDirection:'column', padding:'4px', gap:'4px' }}>
                 <div style={{ flex:1, height:'6px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius:'2px'}}></div>
                 <div style={{ flex:1, height:'6px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius:'2px'}}></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Close</button>
          <button className="btn-primary" onClick={() => onNext(selectedWorkflow)}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default SelectWorkflowModal;
