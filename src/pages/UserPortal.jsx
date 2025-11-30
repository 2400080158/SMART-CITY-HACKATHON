import React, { useState, useEffect } from 'react';

const S_SERVICES = 'sc_services_v1';
const S_INFRA = 'sc_infra_v1';
const S_AMEN = 'sc_amen_v1';

function useSessionData(key, initialFn){
  const [state, setState] = useState(()=> {
    try {
      const raw = sessionStorage.getItem(key);
      if(raw) return JSON.parse(raw);
      const init = initialFn ? initialFn() : [];
      sessionStorage.setItem(key, JSON.stringify(init));
      return init;
    } catch { return []; }
  });
  useEffect(()=> {
    sessionStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  return [state, setState];
}

export default function UserPortal({ user }){
  const [services] = useSessionData(S_SERVICES, () => ([
    { name: "Birth Certificate", type: "Documentation", details: "Apply for birth certificate at municipal office", contact: "123-456-7890" },
    { name: "Road Tax", type: "Tax", details: "Pay road tax online or offline", contact: "123-456-7891" }
  ]));

  const [infra] = useSessionData(S_INFRA, () => ([
    { type: "Road", location: "MG Road", status: "Good", lastMaintenance: "2024-01-15" },
    { type: "Water Supply", location: "Zone A", status: "Operational", lastMaintenance: "2024-02-10" },
    { type: "Street Light", location: "Park Street", status: "Needs Repair", lastMaintenance: "2023-12-20" },
    { type: "Drainage", location: "Market Area", status: "Good", lastMaintenance: "2024-01-20" }
  ]));

  const [amen] = useSessionData(S_AMEN, () => ([
    { name: "Central Park", type: "Park", area: "Sector 2", contact: "011-111-222" },
    { name: "City Hospital", type: "Hospital", area: "Sector 5", contact: "011-333-444" }
  ]));

  const [tab, setTab] = useState('overview');
  const [query, setQuery] = useState('');
  const [issue, setIssue] = useState({ name: user ? user.name : '', area:'', type:'', description:'' });
  const [feedback, setFeedback] = useState({ name: user ? user.name : '', amenity:'', rating:5, comments:'' });

  function submitIssue(e){
    e.preventDefault();
    const key = 'sc_issues_v1';
    const arr = JSON.parse(sessionStorage.getItem(key) || '[]');
    arr.push({ ...issue, date: new Date().toISOString() });
    sessionStorage.setItem(key, JSON.stringify(arr));
    setIssue({ name: user ? user.name : '', area:'', type:'', description:'' });
    alert('Issue submitted');
  }

  function submitFeedback(e){
    e.preventDefault();
    const key = 'sc_feedback_v1';
    const arr = JSON.parse(sessionStorage.getItem(key) || '[]');
    arr.push({ ...feedback, date: new Date().toISOString() });
    sessionStorage.setItem(key, JSON.stringify(arr));
    setFeedback({ name: user ? user.name : '', amenity:'', rating:5, comments:'' });
    alert('Feedback submitted');
  }

  const results = query.trim() ? [
    ...services.filter(s => JSON.stringify(s).toLowerCase().includes(query.toLowerCase())),
    ...infra.filter(s => JSON.stringify(s).toLowerCase().includes(query.toLowerCase())),
    ...amen.filter(s => JSON.stringify(s).toLowerCase().includes(query.toLowerCase()))
  ] : [];

  return (
    <div className="page user-portal">
      <h2>Welcome, {user ? user.name : 'Guest'}</h2>

      <div className="tabs">
        <button className={tab==='overview' ? 'active':''} onClick={()=>setTab('overview')}>Overview</button>
        <button className={tab==='infra' ? 'active':''} onClick={()=>setTab('infra')}>Infrastructure</button>
        <button className={tab==='amen' ? 'active':''} onClick={()=>setTab('amen')}>Amenities</button>
        <button className={tab==='issue' ? 'active':''} onClick={()=>setTab('issue')}>Report Issue</button>
        <button className={tab==='feedback' ? 'active':''} onClick={()=>setTab('feedback')}>Feedback</button>
      </div>

      <div className="tab-content">
        {tab==='overview' && (
          <div>
            <div className="cards-row">
              <div className="feature-card small">
                <h3>Apply Road Tax</h3>
                <p>Pay or view road tax details.</p>
                <div className="card-actions">
                  <button onClick={()=>alert('Road tax apply flow (demo)')}>Apply</button>
                </div>
              </div>
              <div className="feature-card small">
                <h3>Birth Certificate</h3>
                <p>Apply for a birth certificate.</p>
                <div className="card-actions">
                  <button onClick={()=>alert('Birth certificate application (demo)')}>Apply</button>
                </div>
              </div>
              <div className="feature-card small">
                <h3>Trade License</h3>
                <p>Apply for trade/business licenses.</p>
                <div className="card-actions">
                  <button onClick={()=>alert('Trade license apply (demo)')}>Apply</button>
                </div>
              </div>
            </div>

            <div className="search-row" style={{marginTop:20}}>
              <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search services, infra, amenities" />
            </div>
            {query && <div className="results">{results.length===0 ? <div className="no-results">No results</div> : results.map((r,i)=>(
              <div key={i} className="result-card"><strong>{r.name || r.type}</strong><div className="muted">{r.type || r.location}</div><div>{r.details || r.notes || r.contact}</div></div>
            ))}</div>}
          </div>
        )}

        {tab==='infra' && (
          <div>
            <h3 className="section-title"><span className="accent-bar"></span>Infrastructure Details</h3>
            <table className="data-table fancy">
              <thead>
                <tr><th>Type</th><th>Location</th><th>Status</th><th>Last Maintenance</th></tr>
              </thead>
              <tbody>
                {infra.map((it, idx)=>(
                  <tr key={idx}>
                    <td>{it.type}</td>
                    <td>{it.location}</td>
                    <td>{it.status}</td>
                    <td>{it.lastMaintenance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='amen' && (
          <div>
            <h3 className="section-title"><span className="accent-bar"></span>Amenities</h3>
            <div className="cards-row">
              {amen.map((a,i)=>(
                <div className="feature-card small" key={i}>
                  <h3>{a.name}</h3>
                  <p>{a.type} — {a.area}</p>
                  <div className="card-actions"><button onClick={()=>alert('View details (demo)')}>View</button></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==='issue' && (
          <form className="form" onSubmit={submitIssue}>
            <label>Name</label>
            <input value={issue.name} onChange={(e)=>setIssue({...issue, name:e.target.value})} required />
            <label>Area</label>
            <input value={issue.area} onChange={(e)=>setIssue({...issue, area:e.target.value})} required />
            <label>Type</label>
            <select value={issue.type} onChange={(e)=>setIssue({...issue, type:e.target.value})} required>
              <option value="">Select</option><option>Water</option><option>Road</option><option>Garbage</option><option>Street Light</option>
            </select>
            <label>Description</label>
            <textarea value={issue.description} onChange={(e)=>setIssue({...issue, description:e.target.value})} required />
            <div className="form-actions"><button className="primary" type="submit">Submit Issue</button></div>
          </form>
        )}

        {tab==='feedback' && (
          <form className="form" onSubmit={submitFeedback}>
            <label>Name</label>
            <input value={feedback.name} onChange={(e)=>setFeedback({...feedback, name:e.target.value})} required />
            <label>Amenity</label>
            <select value={feedback.amenity} onChange={(e)=>setFeedback({...feedback, amenity:e.target.value})} required>
              <option value="">Select</option>
              {amen.map((a,i)=>(<option key={i} value={a.name}>{a.name}</option>))}
            </select>
            <label>Rating</label>
            <input type="number" min="1" max="5" value={feedback.rating} onChange={(e)=>setFeedback({...feedback, rating:Number(e.target.value)})} required />
            <label>Comments</label>
            <textarea value={feedback.comments} onChange={(e)=>setFeedback({...feedback, comments:e.target.value})} />
            <div className="form-actions"><button className="primary" type="submit">Send Feedback</button></div>
          </form>
        )}

      </div>
    </div>
  );
}
