import React from 'react';
import { useNavigate } from 'react-router-dom';

const CampaignDashboard = () => {
  const navigate = useNavigate();
  const steps = ['Define Target Audience', 'Sender Profiles', 'Settings', 'Stats'];

  return (
    <div style={{ animation: 'fadeIn 0.3s', padding: '0 24px 24px' }}>
      
      {/* Top Stepper Header (Static for Dashboard/Stats View) */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px', marginBottom: '20px', paddingTop: '24px' }}>
        {steps.map((step, idx) => (
          <div key={idx} style={{ 
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 24px', 
            backgroundColor: 'var(--bg-white)', 
            color: idx === 3 ? 'var(--text-dark)' : 'var(--text-gray)',
            borderRadius: '8px', fontWeight: '600', flex: 1, justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.2s', border: '1px solid var(--border-color)',
            boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
          }} onClick={() => navigate(idx === 3 ? '/campaign-detail' : '/advance-campaign')}>
             <div style={{ 
               display: 'flex', alignItems:'center', justifyContent:'center',
               width: '36px', height: '36px', borderRadius: '8px',
               backgroundColor: idx === 3 ? 'var(--primary-color)' : 'var(--bg-f0f4ff)',
               color: idx === 3 ? 'white' : 'var(--primary-color)'
             }}>
               {idx === 0 ? (
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
               ) : idx === 1 ? (
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
               ) : idx === 2 ? (
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
               ) : (
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
               )}
             </div>
            {step}
            {idx < 3 && <span style={{ marginLeft: 'auto', color: 'var(--text-light)' }}>&gt;</span>}
          </div>
        ))}
      </div>

      {/* Top filters */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'center' }}>
        <select className="select-box" style={{ width: '150px' }}>
          <option>All</option>
        </select>
        <div style={{ position: 'relative' }}>
          <svg style={{ position: 'absolute', top: '10px', left: '12px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" className="search-box" placeholder="Search" style={{ paddingLeft: '36px' }} />
        </div>
      </div>

      <div className="responsive-flex-row">
        {/* Left Column (Main) */}
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Header Card */}
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', backgroundColor: 'var(--bg-white)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                <div>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>Tech Founder</h2>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', padding: '2px 8px', borderRadius: '12px', backgroundColor: '#e0e7ff', fontWeight: 500 }}>LinkedIn</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', padding: '2px 8px', borderRadius: '12px', backgroundColor: '#e0e7ff', fontWeight: 500 }}>Email</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ backgroundColor: '#c6f6d5', color: '#276749', padding: '4px 12px', borderRadius: '16px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', backgroundColor: '#38a169', borderRadius: '50%' }}></span>
                  Running
                </span>
                <button style={{ background: 'none', border: '1px solid var(--border-color)', color: 'var(--text-gray)', borderRadius: '6px', padding: '6px 8px', cursor: 'pointer' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg></button>
                <button style={{ background: 'none', border: '1px solid var(--border-color)', color: 'var(--text-gray)', borderRadius: '6px', padding: '6px 8px', cursor: 'pointer' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg></button>
              </div>
            </div>

            {/* Progress Bar */}
            <div style={{ marginBottom: '16px' }}>
               <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius: '4px', overflow: 'hidden' }}>
                 <div style={{ width: '37%', height: '100%', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
               </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-gray)' }}>
              <div style={{ display: 'flex', gap: '20px' }}>
                <span>Created: 8 Jan, 2026</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#38a169', fontWeight: 500 }}><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg> CRM Connected</span>
              </div>
              <span style={{ fontWeight: 500 }}>74 / 200 prospects processed</span>
            </div>
          </div>

          {/* Campaign Overview Card */}
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', backgroundColor: 'var(--bg-white)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-dark)' }}>Campaign Overview</h3>
              <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ padding: '4px 12px', fontSize: '0.8rem', backgroundColor: 'var(--bg-f0f4ff)', color: 'var(--primary-color)', fontWeight: 500, cursor: 'pointer' }}>LinkedIn</div>
                <div style={{ padding: '4px 12px', fontSize: '0.8rem', backgroundColor: 'var(--bg-white)', color: 'var(--text-gray)', fontWeight: 500, cursor: 'pointer' }}>Email</div>
              </div>
            </div>

            <div className="responsive-chart-grid" style={{ marginTop: '24px' }}>
              {/* Bar 1 */}
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                  <div style={{ color: 'var(--text-dark)', fontWeight: 600 }}>New Leads</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>1,628</div>
                </div>
                <div style={{ height: '180px', backgroundColor: '#6e6ef7', borderRadius: '4px', width: '100%', marginTop: 'auto' }}></div>
              </div>
              {/* Bar 2 */}
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                  <div style={{ color: 'var(--text-dark)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Invites Sent <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>988 <span style={{ color: '#48bb78', fontSize: '0.8rem', fontWeight: 600 }}>61%</span></div>
                </div>
                <div style={{ height: '110px', backgroundColor: '#94a3b8', borderRadius: '4px', width: '100%', marginTop: 'auto' }}></div>
              </div>
              {/* Bar 3 */}
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                  <div style={{ color: 'var(--text-dark)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Invites Accepted <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>507 <span style={{ color: '#ed8936', fontSize: '0.8rem', fontWeight: 600 }}>49%</span></div>
                </div>
                <div style={{ height: '70px', backgroundColor: '#c6f6d5', borderRadius: '4px', width: '100%', marginTop: 'auto' }}></div>
              </div>
              {/* Bar 4 */}
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                  <div style={{ color: 'var(--text-dark)', fontWeight: 600 }}>Messages Sent</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>460 <span style={{ color: '#48bb78', fontSize: '0.8rem', fontWeight: 600 }}>91%</span></div>
                </div>
                <div style={{ height: '150px', backgroundColor: '#e2f0cb', borderRadius: '4px', width: '100%', marginTop: 'auto' }}></div>
              </div>
              {/* Bar 5 */}
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
                  <div style={{ color: 'var(--text-dark)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Replies <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>202 <span style={{ color: '#ed8936', fontSize: '0.8rem', fontWeight: 600 }}>44%</span></div>
                </div>
                <div style={{ height: '40px', backgroundColor: '#e2f0cb', borderRadius: '4px', width: '100%', marginTop: 'auto' }}></div>
              </div>
            </div>
          </div>

          {/* Campaign Actions & Reply Performance */}
          <div className="responsive-flex-row">
            {/* Campaign Actions */}
            <div style={{ flex: 1.2, border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', backgroundColor: 'var(--bg-white)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>Campaign Actions</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Execution stats & engagement signals</div>
                </div>
                <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ padding: '2px 8px', fontSize: '0.75rem', backgroundColor: 'var(--bg-f0f4ff)', color: 'var(--primary-color)', fontWeight: 500, cursor: 'pointer' }}>LinkedIn</div>
                  <div style={{ padding: '2px 8px', fontSize: '0.75rem', backgroundColor: 'var(--bg-white)', color: 'var(--text-gray)', fontWeight: 500, cursor: 'pointer' }}>Email</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 24px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Remaining Leads:</span> <span>110</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Profile Viewed:</span> <span>45</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Follow-up message:</span> <span>10</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Profile Followed:</span> <span>140</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>InMails Sent:</span> <span>20</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Skills Endorsed:</span> <span>50</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Emails:</span> <span>89</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #edf2f7', paddingBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Comments Added:</span> <span>54</span>
                </div>
              </div>

              <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', backgroundColor: 'var(--bg-f0f4ff)', borderRadius: '8px' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.9rem' }}>Team:</span>
                <div style={{ display: 'flex', marginLeft: '8px' }}>
                  {[1,2,3].map(i => (
                    <div key={i} style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#cbd5e0', marginLeft: i>1 ? '-8px' : '0', border: '2px solid white', overflow: 'hidden' }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reply Performance */}
            <div style={{ flex: 1, border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', backgroundColor: 'var(--bg-white)' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>Reply Performance</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)', marginBottom: '20px' }}>Top reply channel</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-dark)' }}>Follow-up</span>
                    <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>80%</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius: '4px' }}>
                    <div style={{ width: '80%', height: '100%', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-dark)' }}>InMail</span>
                    <span style={{ color: '#38a169', fontWeight: 600 }}>32%</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius: '4px' }}>
                    <div style={{ width: '32%', height: '100%', backgroundColor: '#38a169', borderRadius: '4px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-dark)' }}>Email</span>
                    <span style={{ color: '#e53e3e', fontWeight: 600 }}>11%</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius: '4px' }}>
                    <div style={{ width: '11%', height: '100%', backgroundColor: '#e53e3e', borderRadius: '4px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-dark)' }}>Connection Message</span>
                    <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>79%</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-e2e8f0)', borderRadius: '4px' }}>
                    <div style={{ width: '79%', height: '100%', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar Cards) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Reply Analysis */}
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', backgroundColor: 'var(--bg-white)' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '20px' }}>Reply Analysis</h3>
            
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              {/* Segmented SVG Graphic Mock */}
              <div style={{ position: 'relative', width: '180px', height: '110px' }}>
                <svg width="180" height="100" viewBox="0 0 180 100">
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 180) / 23;
                    const isActive = i <= (23 * 0.80); // 80%
                    return (
                      <line 
                        key={i}
                        x1="15" y1="90" x2="35" y2="90" 
                        transform={`rotate(${angle}, 90, 90)`} 
                        stroke={isActive ? 'var(--primary-color)' : 'var(--bg-e2e8f0)'} 
                        strokeWidth="5" 
                        strokeLinecap="round" 
                      />
                    );
                  })}
                </svg>
                <div style={{ position: 'absolute', bottom: '15px', left: '0', right: '0', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary-color)', lineHeight: 1 }}>80%</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)', fontWeight: 500 }}>Discussions</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', fontSize: '0.85rem', marginBottom: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
               <span style={{ color: 'var(--text-gray)' }}>Status</span>
               <span style={{ color: 'var(--text-gray)', textAlign: 'right' }}>Results</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--primary-color)' }}></span> Positive
                </span>
                <span style={{ fontWeight: 600 }}>12%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ed8936' }}></span> Neutral
                </span>
                <span style={{ fontWeight: 600 }}>14%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#e53e3e' }}></span> Negative
                </span>
                <span style={{ fontWeight: 600 }}>8%</span>
              </div>
            </div>
          </div>

          {/* Recent Campaign Activity */}
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', backgroundColor: 'var(--bg-white)', flex: 1 }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '20px' }}>Recent Campaign Activity</h3>
            
            <div style={{ position: 'relative' }}>
               <div style={{ position: 'absolute', top: '10px', bottom: '20px', left: '11px', width: '2px', backgroundColor: 'var(--bg-e2e8f0)', zIndex: 0 }}></div>
               
               <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                 <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                 </div>
                 <div>
                   <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>09:14 AM</div>
                   <div style={{ fontSize: '0.9rem', color: 'var(--text-dark)' }}>Campaign started<br/>by <b>Aman S.</b></div>
                 </div>
               </div>

               <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                 <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#805ad5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                 </div>
                 <div>
                   <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>10:30 AM</div>
                   <div style={{ fontSize: '0.9rem', color: 'var(--text-dark)' }}>Reply received<br/>from <b>Suresh K.</b></div>
                 </div>
               </div>

               <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                 <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#e53e3e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                 </div>
                 <div>
                   <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>10:35 AM</div>
                   <div style={{ fontSize: '0.9rem', color: 'var(--text-dark)' }}>Follow-up message sent<br/>by <b>System</b></div>
                 </div>
               </div>

               <div style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
                 <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#ed8936', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                 </div>
                 <div>
                   <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '2px' }}>10:45 AM</div>
                   <div style={{ fontSize: '0.9rem', color: 'var(--text-dark)' }}>Campaign paused<br/>by <b>Aman S.</b></div>
                 </div>
               </div>
            </div>
            
            <button style={{ color: 'var(--primary-color)', background: 'none', border: 'none', fontSize: '0.85rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '24px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              Open Activity Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDashboard;
