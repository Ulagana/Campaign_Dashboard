import React from 'react';

const StatsEmpty = ({ onLaunch }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '400px', animation: 'fadeIn 0.3s' }}>
      <div style={{ position: 'relative', width: '200px', height: '150px', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
        {/* Simple abstraction of the stats graphic */}
        <div style={{ width: '120px', height: '120px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius: '12px', position: 'absolute', bottom: '10px', right: '30px', opacity: 0.5 }}></div>
        <div style={{ width: '120px', height: '120px', backgroundColor: '#cbd5e0', borderRadius: '12px', position: 'absolute', bottom: '20px', left: '30px', opacity: 0.7 }}></div>
        <div style={{ width: '130px', height: '130px', backgroundColor: 'var(--bg-edf2f7)', borderRadius: '50%', border: '4px solid white', position: 'absolute', bottom: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
           {/* Pie chart segments */}
           <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'conic-gradient(var(--text-gray) 0% 25%, #cbd5e0 25% 70%, #a0aec0 70% 100%)' }}></div>
        </div>
      </div>
      
      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '12px' }}>No Stats Yet</h2>
      <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: '32px' }}>Once Campaign is launched, Statistics will be shown here.</p>
      
      <button 
        className="btn-primary" 
        style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}
        onClick={onLaunch}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13.5 10.5L21 3"></path><path d="M16 3h5v5"></path><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path></svg>
        Launch Campaign
      </button>
    </div>
  );
};

export default StatsEmpty;
