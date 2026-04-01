import React, { useState } from 'react';
import TrainAIModal from './TrainAIModal';

const Settings = () => {
  const [showAIModal, setShowAIModal] = useState(false);
  const [activeDays, setActiveDays] = useState(['MON', 'TUE', 'WED', 'THU', 'FRI']);
  const [aiMessageEnabled, setAiMessageEnabled] = useState(false);
  const [aiHandleEnabled, setAiHandleEnabled] = useState(false);

  const toggleDay = (day) => {
    setActiveDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };
  return (
    <div style={{ animation: 'fadeIn 0.3s' }}>
      
      {/* Campaign Name */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontWeight: 500, color: 'var(--text-dark)', marginBottom: '8px' }}>Campaign name</label>
        <input 
          type="text" 
          defaultValue="New Outreach Campaign"
          style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none', color: 'var(--text-dark)', fontSize: '0.95rem', backgroundColor: 'var(--bg-white)' }}
        />
      </div>

      {/* Settings Grid */}
      <div className="responsive-grid-2" style={{ marginBottom: '20px' }}>
        
        {/* Sending Window */}
        <div>
          <label style={{ display: 'block', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>Sending Window</label>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-gray)', marginBottom: '16px' }}>Define when the campaign runs</div>
          
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '20px', backgroundColor: 'var(--bg-white)' }}>
            <select style={{ width: '100%', padding: '12px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', outline: 'none', appearance: 'none', background: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23718096%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E") no-repeat right 16px center', backgroundColor: 'var(--bg-white)', marginBottom: '16px' }}>
              <option>USA Outreach Time</option>
            </select>
            
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day) => {
                const isActive = activeDays.includes(day);
                return (
                  <button 
                    key={day}
                    onClick={() => toggleDay(day)}
                    style={{ 
                      flex: 1, padding: '8px 0', borderRadius: '6px', border: isActive ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                      backgroundColor: isActive ? 'var(--primary-color)' : 'var(--bg-white)',
                      color: isActive ? 'white' : 'var(--text-gray)',
                      fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >{day}</button>
                )
              })}
              <button onClick={() => setActiveDays([])} style={{ padding: '0 12px', border: '1px solid var(--border-color)', borderRadius: '6px', backgroundColor: 'transparent', color: 'var(--text-gray)', cursor: 'pointer', transition: 'all 0.2s' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <svg style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-gray)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <input type="text" defaultValue="11:30 AM - 04:00 PM" style={{ width: '100%', padding: '10px 10px 10px 36px', borderRadius: '6px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '0.9rem', backgroundColor: 'var(--bg-white)', color: 'var(--text-dark)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <input type="text" defaultValue="USA Timezone" style={{ width: '100%', padding: '10px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', outline: 'none', fontSize: '0.9rem', backgroundColor: 'var(--bg-white)', color: 'var(--text-dark)' }} />
              </div>
            </div>
            
            <button style={{ color: 'var(--primary-color)', background: 'none', border: 'none', fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              + Add New Window
            </button>
          </div>
        </div>

        {/* AI Assist */}
        <div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>
             <label style={{ fontWeight: 600, color: 'var(--text-dark)' }}>AI Assist</label>
             <span style={{ backgroundColor: 'var(--bg-edf2f7)', color: 'var(--text-gray)', fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px' }}>Optional</span>
           </div>
           <div style={{ fontSize: '0.85rem', color: 'var(--text-gray)', marginBottom: '16px' }}>Define when the campaign runs</div>
           
           <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-white)' }}>
              <div style={{ padding: '20px', display: 'flex', justifyContent: 'flex-end', borderBottom: '1px dashed var(--border-color)' }}>
                 <button className="btn-primary" onClick={() => setShowAIModal(true)} style={{ padding: '8px 20px', borderRadius: '4px' }}>Train AI</button>
              </div>
              
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a0aec0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                    <div>
                      <div style={{ fontWeight: 500, color: 'var(--text-dark)', marginBottom: '4px' }}>Auto message after reply detected</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>AI auto-replies to leads who message you back</div>
                    </div>
                  </div>
                  {/* Toggle Switch */}
                  <div onClick={() => setAiMessageEnabled(!aiMessageEnabled)} style={{ width: '44px', height: '24px', backgroundColor: aiMessageEnabled ? 'var(--primary-color)' : 'var(--bg-e2e8f0)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background-color 0.2s', flexShrink: 0 }}>
                    <div style={{ width: '18px', height: '18px', backgroundColor: '#ffffff', borderRadius: '50%', position: 'absolute', top: '3px', left: aiMessageEnabled ? '23px' : '3px', boxShadow: '0 1px 3px rgba(0,0,0,0.3)', transition: 'left 0.2s' }}></div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a0aec0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>
                    <div>
                      <div style={{ fontWeight: 500, color: 'var(--text-dark)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        Auto handle leads after 
                        <input type="number" defaultValue="2" style={{ width: '40px', padding: '2px 4px', border: '1px solid var(--border-color)', borderRadius: '4px', textAlign: 'center', backgroundColor: 'var(--bg-white)', color: 'var(--text-dark)' }} />
                        Follow-ups
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>AI takes over after two follow-ups.</div>
                    </div>
                  </div>
                  {/* Toggle Switch */}
                  <div onClick={() => setAiHandleEnabled(!aiHandleEnabled)} style={{ width: '44px', height: '24px', backgroundColor: aiHandleEnabled ? 'var(--primary-color)' : 'var(--bg-e2e8f0)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background-color 0.2s', flexShrink: 0 }}>
                    <div style={{ width: '18px', height: '18px', backgroundColor: '#ffffff', borderRadius: '50%', position: 'absolute', top: '3px', left: aiHandleEnabled ? '23px' : '3px', boxShadow: '0 1px 3px rgba(0,0,0,0.3)', transition: 'left 0.2s' }}></div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* Zapier / Integrations Block */}
      <div style={{ backgroundColor: 'var(--bg-f8fafc)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary-color)' }} />
          <span style={{ fontWeight: 500, color: 'var(--text-dark)' }}>Select events to trigger zapier</span>
          <span style={{ color: 'var(--text-gray)', fontSize: '0.8rem', border: '1px solid var(--border-color)', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>?</span>
        </div>
        
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary-color)' }} /> Response received
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /> Invite sent
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /> Invitation accepted
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /> Invitation withdrawn
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
            <input type="checkbox" style={{ accentColor: 'var(--primary-color)' }} /> Followup Sent
          </label>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.85rem', color: 'var(--text-gray)', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          <span>Works With</span>
          <span style={{ color: '#ff4a00', fontWeight: 'bold' }}>zapier</span>
          <span style={{ color: '#ff6c37', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap:'4px' }}>
             <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg> n8n
          </span>
          <span style={{ color: '#8854d0', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap:'4px' }}>
             <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg> webhooks
          </span>
        </div>
      </div>

      <div style={{ marginTop: '16px', fontSize: '0.8rem', color: 'var(--text-gray)' }}>
        If a lead answers your invite, message, or InMail, we<br/>stop sending further steps automatically. <a href="#" style={{color: 'var(--primary-color)', textDecoration: 'none'}}>Learn more</a>
      </div>

      {showAIModal && <TrainAIModal onClose={() => setShowAIModal(false)} />}
    </div>
  );
};

export default Settings;
