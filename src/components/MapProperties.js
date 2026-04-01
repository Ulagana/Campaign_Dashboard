import React from 'react';

const MapProperties = () => {
  const fields = [
    { field: 'Full name', col: 'Full name', count: 35, icon: '👤' },
    { field: 'First name', col: 'First name', count: 3, icon: '👤' },
    { field: 'Last name', col: 'Last name', count: 12, icon: '👤' },
    { field: 'Company Name', col: 'Company Name', count: 36, icon: '🏢' },
    { field: 'Position', col: 'Position', count: 25, icon: '💼' },
    { field: 'Headline', col: 'Headline', count: 25, icon: '📝' },
  ];

  const unmapped = [
    { name: 'Location', count: 9, matchCount: 3 },
    { name: 'Industry', count: 3, matchCount: 3 },
    { name: 'Notes', count: 9, matchCount: 9 },
  ];

  return (
    <div style={{ animation: 'fadeIn 0.3s', marginTop: '16px' }}>
      <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-white)' }}>
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '8px' }}>Map Properties</h3>
            <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#48bb78', fontWeight: 600 }}>✓</span> Make sure file includes contact name and phone number
            </p>
          </div>
          <button style={{ background: 'none', border: 'none', color: '#fc8181', cursor: 'pointer' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
        
        <div style={{ display: 'flex' }}>
          {/* Main Table area */}
          <div style={{ flex: 2, padding: '20px', borderRight: '1px solid var(--border-color)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-dark)' }}>Contact Field</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-dark)' }}>CSV Column</div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {fields.map((f, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'center' }}>
                  <div style={{ border: '1px solid var(--border-color)', borderRadius: '6px', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#48bb78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                    {f.field}
                  </div>
                  
                  <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#f7fafc', borderRadius: '6px', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-dark)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '1rem' }}>{f.icon}</span>
                      <span>{f.col}</span>
                    </div>
                    <span style={{ color: 'var(--text-gray)', fontSize: '0.85rem' }}>({f.count})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Unmapped side */}
          <div style={{ flex: 1, padding: '20px', backgroundColor: '#fcfcfc' }}>
            <h4 style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-dark)', marginBottom: '16px' }}>Unmapped Works</h4>
            <div style={{ position: 'relative', marginBottom: '16px' }}>
              <svg style={{ position: 'absolute', top: '10px', left: '10px' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" placeholder="Search" style={{ width: '100%', padding: '8px 8px 8px 30px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.85rem' }} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {unmapped.map((u, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '10px 16px', backgroundColor: 'var(--bg-white)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                    <span>{u.name} ({u.count})</span>
                  </div>
                  <span style={{ color: 'var(--text-gray)', fontSize: '0.85rem' }}>({u.matchCount})</span>
                </div>
              ))}
            </div>
            
             <div style={{ marginTop: '16px', textAlign: 'right' }}>
               <button style={{ background: 'none', border: 'none', color: 'var(--primary-color)', fontSize: '0.85rem', cursor: 'pointer' }}>Clear All Matched</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapProperties;
