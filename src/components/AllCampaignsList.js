import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const AllCampaignsList = () => {
  const navigate = useNavigate();
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenDropdownIndex(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const campaigns = [
    { name: 'Tech Founder', date: '21 Jan, 2026', crmTime: '2h ago', limit: '40 invites/day' },
    { name: 'Growth Ca...', date: '21 Jan, 2026', crmTime: 'Sync to CRM', limit: '40 invites/day', crmSynced: false },
    { name: 'Campaign P...', date: '21 Jan, 2026', crmTime: 'Sync to CRM', limit: '40 invites/day', crmSynced: false },
    { name: 'Lead Engine', date: '21 Jan, 2026', crmTime: '1d ago', limit: '40 invites/day' },
    { name: 'Campaign Hub', date: '21 Jan, 2026', crmTime: '5h ago', limit: '40 invites/day' },
    { name: 'Tech Founder', date: '21 Jan, 2026', crmTime: '6h ago', limit: '40 invites/day' },
    { name: 'Tech Founder', date: '21 Jan, 2026', crmTime: '6h ago', limit: '40 invites/day' },
    { name: 'Tech Founder', date: '21 Jan, 2026', crmTime: '6h ago', limit: '40 invites/day' },
  ];

  return (
    <div style={{ animation: 'fadeIn 0.3s', padding: '0 24px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '8px' }}>All Campaigns List</h2>
          <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem' }}>A quick look at all of your outreach initiatives</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/advance-campaign')}>New Campaign</button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <select style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', outline: 'none', appearance: 'none', background: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23718096%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E") no-repeat right 12px center', backgroundColor: 'var(--bg-white)', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
            <option>Channel</option>
          </select>
          <select style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', outline: 'none', appearance: 'none', background: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23718096%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E") no-repeat right 12px center', backgroundColor: 'var(--bg-white)', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
            <option>Status</option>
          </select>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-gray)', fontSize: '0.85rem', cursor: 'pointer' }}>Clear All</button>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: 'var(--text-gray)', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
          Export List
        </button>
      </div>

      <div style={{ backgroundColor: 'var(--bg-white)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ width: '100%', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-f8fafc)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '16px 24px', width: '40px' }}><input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /></th>
                <th style={{ padding: '16px 12px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>All Campaigns</th>
                <th style={{ padding: '16px 12px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>CRM</th>
                <th style={{ padding: '16px 12px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Invites Sent</th>
                <th style={{ padding: '16px 12px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Reply Rate</th>
                <th style={{ padding: '16px 12px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Sent</th>
                <th style={{ padding: '16px 12px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Sender</th>
                <th style={{ padding: '16px 12px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                <th style={{ padding: '16px 24px', fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Daily Limit</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((camp, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)', position: 'relative', zIndex: openDropdownIndex === idx ? 20 : 1 }}>
                  <td style={{ padding: '16px 24px' }}><input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /></td>
                  
                  <td style={{ padding: '16px 12px', minWidth: '200px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 600, color: 'var(--text-dark)', cursor: 'pointer' }} onClick={() => navigate('/campaign-detail')}>{camp.name}</span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <span style={{ fontSize: '0.7rem', color: 'var(--primary-color)', padding: '1px 6px', borderRadius: '12px', backgroundColor: '#e0e7ff', fontWeight: 500 }}>LinkedIn</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--primary-color)', padding: '1px 6px', borderRadius: '12px', backgroundColor: '#e0e7ff', fontWeight: 500 }}>Email</span>
                        </div>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Created On: {camp.date}</div>
                    </div>
                  </td>
                  
                  <td style={{ padding: '16px 12px' }}>
                    {camp.crmSynced !== false ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', color: 'var(--text-dark)', fontWeight: 500 }}>
                          <span style={{ color: '#dd6b20' }}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg></span> Synced
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>{camp.crmTime}</span>
                      </div>
                    ) : (
                       <span style={{ fontSize: '0.85rem', color: 'var(--text-gray)' }}>{camp.crmTime}</span>
                    )}
                  </td>
                  
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.9rem' }}>265</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>15% Accepted</span>
                    </div>
                  </td>
                  
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.9rem' }}>125</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>10% Received</span>
                    </div>
                  </td>
                  
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.9rem' }}>400</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>10% Mail Opened</span>
                    </div>
                  </td>
                  
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', position: 'relative' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--bg-e2e8f0)', overflow: 'hidden', border: '2px solid white', zIndex: 2 }}>
                        <img src="https://ui-avatars.com/api/?name=User+One&background=random" style={{width:'100%'}} alt="" />
                      </div>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--bg-e2e8f0)', overflow: 'hidden', border: '2px solid white', marginLeft: '-12px', zIndex: 1 }}>
                        <img src="https://ui-avatars.com/api/?name=User+Two&background=random" style={{width:'100%'}} alt="" />
                      </div>
                    </div>
                  </td>
                  
                  <td style={{ padding: '16px 12px' }}>
                    <span style={{ backgroundColor: '#c6f6d5', color: '#276749', padding: '4px 8px', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '6px', height: '6px', backgroundColor: '#38a169', borderRadius: '50%' }}></span>
                      Running
                    </span>
                  </td>
                  
                  <td style={{ padding: '16px 24px', position: 'relative' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ border: '1px solid var(--border-color)', borderRadius: '16px', padding: '4px 12px', fontSize: '0.8rem', color: 'var(--text-gray)' }}>
                        {camp.limit}
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenDropdownIndex(openDropdownIndex === idx ? null : idx);
                        }} 
                        style={{ background: 'none', border: 'none', color: 'var(--text-gray)', cursor: 'pointer', padding: '4px' }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
                      </button>
                    </div>
                    {/* Popover Menu dynamically toggled per row */}
                    {openDropdownIndex === idx && (
                      <div ref={menuRef} style={{ position: 'absolute', right: '40px', top: '40px', backgroundColor: 'var(--bg-white)', borderRadius: '8px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', border: '1px solid var(--border-color)', padding: '8px 0', minWidth: '160px', zIndex: 10 }}>
                        <div onClick={() => navigate('/campaign-detail')} style={{ padding: '10px 16px', fontSize: '0.9rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', ':hover': { backgroundColor: '#f7fafc' } }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                          View Analytics
                        </div>
                        <div style={{ padding: '10px 16px', fontSize: '0.9rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M13 6h3a2 2 0 0 1 2 2v7"></path><line x1="6" y1="9" x2="6" y2="21"></line></svg>
                          Edit Sequence
                        </div>
                        <div style={{ padding: '10px 16px', fontSize: '0.9rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                          Duplicate
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllCampaignsList;
