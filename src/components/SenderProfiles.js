import React, { useState } from 'react';

const SenderProfiles = () => {
  const [activeTab, setActiveTab] = useState('linkedin');

  return (
    <div style={{ animation: 'fadeIn 0.3s' }}>
      
      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '20px' }}>
        <button 
          style={{ 
            padding: '12px 24px', 
            background: activeTab === 'linkedin' ? '#f0f4ff' : 'transparent',
            border: `1px solid ${activeTab === 'linkedin' ? 'var(--primary-color)' : 'transparent'}`,
            borderBottom: activeTab === 'linkedin' ? 'none' : `1px solid var(--border-color)`,
            borderTopLeftRadius: '8px', 
            borderTopRightRadius: '8px',
            color: activeTab === 'linkedin' ? 'var(--primary-color)' : 'var(--text-gray)',
            fontWeight: 500,
            cursor: 'pointer',
            position: 'relative',
            top: '1px'
          }}
          onClick={() => setActiveTab('linkedin')}
        >
          LinkedIn Profile
        </button>
        <button 
          style={{ 
            padding: '12px 24px', 
            background: activeTab === 'email' ? '#f0f4ff' : 'transparent',
            border: `1px solid ${activeTab === 'email' ? 'var(--primary-color)' : 'transparent'}`,
            borderBottom: activeTab === 'email' ? 'none' : `1px solid var(--border-color)`,
            borderTopLeftRadius: '8px', 
            borderTopRightRadius: '8px',
            color: activeTab === 'email' ? 'var(--primary-color)' : 'var(--text-gray)',
            fontWeight: 500,
            cursor: 'pointer',
            position: 'relative',
            top: '1px'
          }}
          onClick={() => setActiveTab('email')}
        >
          Email Accounts
        </button>
      </div>

      {activeTab === 'linkedin' && (
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-white)' }}>
          {/* Header */}
          <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ backgroundColor: '#0a66c2', color: 'white', padding: '2px 4px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>in</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-dark)' }}>LinkedIn Profile</h3>
              </div>
              <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem' }}>Pick which LinkedIn profiles you want to use for this campaign.</p>
            </div>
            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>+ Add Account</button>
          </div>

          {/* Table Controls */}
          <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
              Show 
              <select style={{ border: 'none', background: 'transparent', fontWeight: 500, color: 'var(--text-dark)' }}>
                <option>10</option>
              </select>
            </div>
            <div style={{ position: 'relative' }}>
              <svg style={{ position: 'absolute', top: '8px', left: '10px' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" placeholder="Search" style={{ padding: '6px 8px 6px 30px', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.85rem' }} />
            </div>
          </div>

          {/* Table */}
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f7fafc', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '12px 24px', width: '40px' }}><input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /></th>
                  <th style={{ padding: '12px', fontSize: '0.8rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Name</th>
                  <th style={{ padding: '12px', fontSize: '0.8rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Health</th>
                  <th style={{ padding: '12px', fontSize: '0.8rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Daily Limits</th>
                  <th style={{ padding: '12px', fontSize: '0.8rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Account Type</th>
                  <th style={{ padding: '12px 24px', fontSize: '0.8rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '16px 24px' }}><input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /></td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--bg-e2e8f0)', overflow: 'hidden' }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.95rem' }}>Edgar Jones</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>1,250 connections</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    {/* Ring for health */}
                    <div style={{ position: 'relative', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.85rem', color: 'var(--text-dark)' }}>
                      <svg viewBox="0 0 36 36" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                        <path 
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none" stroke="#e2e8f0" strokeWidth="3" />
                        <path 
                          strokeDasharray="72, 100"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none" stroke="#ed8936" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      <span style={{ position: 'relative', zIndex: 1 }}>72</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ border: '1px solid var(--border-color)', borderRadius: '16px', padding: '4px 12px', display: 'inline-block', fontSize: '0.85rem', color: 'var(--text-dark)' }}>
                      Invites: 40/day
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                      <span style={{ backgroundColor: '#d69e2e', color: 'white', padding: '1px 3px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>in</span>
                      Premium
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <span style={{ backgroundColor: '#e6fffa', color: '#38b2ac', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 600 }}>
                      Connected
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'email' && (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-gray)', border: '1px dashed var(--border-color)', borderRadius: '8px' }}>
          Email Accounts functionality goes here
        </div>
      )}
    </div>
  );
};

export default SenderProfiles;
