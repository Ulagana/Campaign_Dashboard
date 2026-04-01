import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LookalikeModal from './LookalikeModal';
import MapProperties from './MapProperties';
import SenderProfiles from './SenderProfiles';
import Settings from './Settings';
import StatsEmpty from './StatsEmpty';



const AdvanceCampaign = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0); // 0 = Target Audience, 1 = Sender Profiles, etc.
  const [importMethod, setImportMethod] = useState(null); // 'linkedin' | 'csv' | 'lookalike' | 'webhook' | null
  const [csvStep, setCsvStep] = useState(1); // 1 = Upload, 2 = Map Properties
  const [isLookalikeModalOpen, setIsLookalikeModalOpen] = useState(false);
  const [selectedLookalike, setSelectedLookalike] = useState(null);

  const steps = ['Define Target Audience', 'Sender Profiles', 'Settings', 'Stats'];

  const methods = [
    {
      id: 'linkedin',
      icon: 'in', // placeholder
      title: 'LinkedIn Search',
      desc: '(Basic, Sales Nav, Post, Group or Event URL)',
    },
    {
      id: 'csv',
      icon: '📅', // placeholder 
      title: 'Upload CSV File',
      desc: 'Upload LinkedIn profiles via CSV. Download Sample',
    },
    {
      id: 'lookalike',
      icon: '👥',
      title: 'Lookalike Audience',
      desc: 'Use Lead Finder to find audience.',
    },
    {
      id: 'webhook',
      icon: '🔗',
      title: 'Inbound Webhook',
      desc: 'Sync leads from zapier, n8n make in real time',
    }
  ];

  const handleMethodSelect = (methodId) => {
    setImportMethod(methodId);
    if (methodId === 'lookalike') {
      setIsLookalikeModalOpen(true);
    }
    if (methodId === 'csv') {
      setCsvStep(1);
    }
  };

  const handleNextStep = () => {
    if (currentStep === 0 && importMethod === 'csv' && csvStep === 1) {
      setCsvStep(2); // Move to map properties
    } else if (currentStep < 3) {
      setCurrentStep(curr => curr + 1);
    }
  };
  
  const handlePrevStep = () => {
    if (currentStep === 0 && importMethod === 'csv' && csvStep === 2) {
      setCsvStep(1);
    } else if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    } else {
      navigate('/campaigns');
    }
  };

  return (
    <div style={{ padding: '0 24px 24px' }}>
      
      <div className="campaign-container" style={{ marginTop: '24px' }}>
        
        {/* Top Stepper Header */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px', marginBottom: '20px' }}>
          {steps.map((step, idx) => (
            <div key={idx} style={{ 
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 24px', 
              backgroundColor: currentStep === idx ? 'var(--primary-color)' : 'var(--bg-f0f4ff)', 
              color: currentStep === idx ? 'white' : 'var(--primary-color)',
              borderRadius: '8px', fontWeight: '500', flex: 1, justifyContent: 'center',
            }}>
               {/* SVG Icons representing the step */}
               <div style={{ display: 'flex', alignItems:'center', justifyContent:'center' }}>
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
              {idx < 3 && <span style={{ marginLeft: '12px', color: currentStep === idx ? 'white' : 'var(--text-light)' }}>&gt;</span>}
            </div>
          ))}
        </div>

        {/* Step Content */}
        {currentStep === 0 && (
          <div style={{ display: 'flex', gap: '20px', position: 'relative' }}>
            {/* Step 0: Target Audience Vertical Stepper */}
            {csvStep === 2 ? (
                // When Map Properties is active
                <div style={{ width: '100%' }}>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ position: 'relative', width: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#48bb78', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', zIndex: 2 }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <div style={{ width: '2px', backgroundColor: 'var(--border-color)', minHeight: '40px', margin: '4px 0' }}></div>
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#48bb78', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', zIndex: 2 }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <div style={{ width: '2px', backgroundColor: 'var(--border-color)', flex: 1, minHeight: '60px', margin: '4px 0' }}></div>
                    </div>
                    
                    <div style={{ flex: 1, paddingBottom: '20px' }}>
                       {/* Completed Steps Collapsed bars */}
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: 'var(--bg-white)', border: '1px solid var(--border-color)', borderRadius: '8px', marginBottom: '16px', color: 'var(--text-dark)', fontWeight: 500 }}>
                          <div>Upload CSV file Selected <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)', marginLeft: '12px' }}>Step 1 of 2</span></div>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
                       </div>
                       
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', backgroundColor: 'var(--bg-white)', border: '1px solid var(--border-color)', borderRadius: '8px', marginBottom: '16px', color: 'var(--text-dark)', fontWeight: 500 }}>
                          <div>Upload CSV File <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)', marginLeft: '12px' }}>Step 1 of 2</span></div>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-gray)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
                       </div>

                       <MapProperties />
                    </div>
                  </div>
                </div>
            ) : (
               <>
                <div style={{ position: 'relative', width: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: importMethod ? '#48bb78' : 'var(--border-color)', border: '2px solid var(--bg-white)', zIndex: 2 }}></div>
                  <div style={{ width: '2px', backgroundColor: 'var(--border-color)', flex: 1, minHeight: '100px', margin: '4px 0' }}></div>
                  {importMethod && (
                    <>
                       <div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid var(--primary-color)', backgroundColor: 'var(--bg-white)', zIndex: 2 }}></div>
                       <div style={{ width: '2px', backgroundColor: 'var(--border-color)', flex: 1, minHeight: '100px', margin: '4px 0' }}></div>
                    </>
                  )}
                </div>
                
                <div style={{ flex: 1 }}>
                  {/* Sub-step A: Choose Import Method */}
                  <div style={{ marginBottom: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Choose Import Method <span style={{color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: 400}}>{importMethod ? 'Step 1 of 2' : ''}</span></h3>
                      <button style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
                      </button>
                    </div>
                    
                    <div className="responsive-grid-4">
                      {methods.map(method => (
                        <div 
                          key={method.id}
                          onClick={() => handleMethodSelect(method.id)}
                          style={{ 
                            border: `1px solid ${importMethod === method.id ? 'var(--primary-color)' : 'var(--border-color)'}`,
                            borderRadius: '8px', padding: '20px', cursor: 'pointer', position: 'relative',
                            backgroundColor: importMethod === method.id ? 'var(--bg-f0f4ff)' : 'var(--bg-white)',
                            transition: 'all 0.2s',
                          }}
                        >
                          {importMethod === method.id && (
                            <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--primary-color)', color: 'white', borderRadius: '4px', padding: '2px', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                          )}
                          <div style={{ fontSize: '1.5rem', marginBottom: '12px', color: 'var(--text-gray)' }}>{method.icon}</div>
                          <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '8px', color: 'var(--text-dark)' }}>{method.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)', lineHeight: 1.4 }}>{method.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sub-step B: Contextual Form  */}
                  {importMethod === 'linkedin' && (
                    <div style={{ animation: 'fadeIn 0.3s' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-dark)' }}>Paste LinkedIn Search URL</h3>
                      
                      <div style={{ backgroundColor: 'var(--bg-f8fafc)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.9rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ backgroundColor: '#0a66c2', color: 'white', padding: '2px 4px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>in</span>
                            <span>Find your target audience with <a href="#" style={{color:'var(--primary-color)'}}>LinkedIn Search</a> or <a href="#" style={{color:'var(--primary-color)'}}>Sales Navigator</a> or <a href="#" style={{color:'var(--primary-color)'}}>Post URL</a> or <a href="#" style={{color:'var(--primary-color)'}}>Group URL</a></span>
                          </div>
                          <a href="#" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>Search Guide</a>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '12px' }}>
                          <input 
                            type="text" 
                            placeholder="https://www.linkedin.com/search/results/people/?keywords=" 
                            style={{ flex: 1, padding: '12px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', outline: 'none' }}
                            defaultValue="https://www.linkedin.com/search/results/people/?keywords=" // Just to show populated state
                          />
                          <button className="btn-primary" style={{ padding: '12px 24px' }} onClick={handleNextStep}>Validate</button>
                        </div>
                        <div style={{ marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-gray)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{color: 'var(--primary-color)'}}>*</span> Paste the search URL directly from LinkedIn
                        </div>
                      </div>
                    </div>
                  )}

                  {importMethod === 'csv' && (
                    <div style={{ animation: 'fadeIn 0.3s' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-dark)' }}>Upload CSV File <span style={{color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: 400}}>Step 1 of 2</span></h3>
                        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
                        </button>
                      </div>
                      
                      <div style={{ 
                        border: '2px dashed var(--border-color)', borderRadius: '8px', padding: '40px', 
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        backgroundColor: 'var(--bg-f8fafc)', marginBottom: '16px', cursor: 'pointer'
                      }} onClick={() => setCsvStep(2)}>
                        <div style={{ backgroundColor: 'var(--bg-e0e7ff)', color: 'var(--primary-color)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                        </div>
                        <div style={{color: 'var(--primary-color)', fontWeight: 500, marginBottom: '8px'}}>Drag a File <span style={{color: 'var(--text-dark)'}}>or click a browse</span></div>
                        <div style={{color: 'var(--text-gray)', fontSize: '0.9rem'}}>File with up to 100 rows works best</div>
                      </div>
                      <div>
                         <a href="#" style={{ color: 'var(--primary-color)', fontSize: '0.85rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                           Download a sample file
                         </a>
                      </div>
                    </div>
                  )}

                  {importMethod === 'lookalike' && selectedLookalike && (
                    <div style={{ animation: 'fadeIn 0.3s' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '16px' }}>Lookalike Settings</h3>
                      <p style={{ color: 'var(--text-gray)', marginBottom: '20px' }}>You have selected '{selectedLookalike}' list.</p>
                      <button className="btn-primary" style={{ padding: '12px 24px' }} onClick={handleNextStep}>Find Lookalike Audience</button>
                    </div>
                  )}
                </div>
               </>
            )}
          </div>
        )}

        {currentStep === 1 && (
           <SenderProfiles />
        )}

        {currentStep === 2 && (
           <Settings />
        )}

        {currentStep === 3 && (
           <StatsEmpty onLaunch={() => alert('Campaign Launched!')} />
        )}
      </div>
      
      {/* Bottom Footer Action buttons */}
      {currentStep < 3 && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', gap: '8px' }}>
          {(currentStep > 0 || (currentStep === 0 && importMethod === 'csv' && csvStep === 2)) && (
             <button 
               className="btn-secondary" 
               style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'none', padding: '12px', color: 'var(--primary-color)', cursor: 'pointer', backgroundColor: 'transparent' }}
               onClick={handlePrevStep}
             >
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-7a4 4 0 0 0-4-4H4"></path></svg>
               Previous
             </button>
          )}
          
          <button 
            className={(importMethod || currentStep > 0) ? "btn-primary" : "btn-secondary"} 
            style={(!importMethod && currentStep === 0) ? { opacity: 0.5, cursor: 'not-allowed', padding: '12px 24px' } : { padding: '12px 24px', cursor: 'pointer' }}
            onClick={handleNextStep}
            disabled={!importMethod && currentStep === 0}
          >
            {currentStep === 1 ? 'Submit' : 'Next'}
          </button>
        </div>
      )}

      <LookalikeModal 
        isOpen={isLookalikeModalOpen}
        onClose={() => setIsLookalikeModalOpen(false)}
        onSelect={(list) => {
          setSelectedLookalike(list);
          setIsLookalikeModalOpen(false);
        }}
      />
      
    </div>
  );
};

export default AdvanceCampaign;
