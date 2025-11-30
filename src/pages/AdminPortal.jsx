import React, { useState, useEffect } from 'react';

const S_SERVICES = 'sc_services_v1';
const S_INFRA = 'sc_infra_v1';
const S_AMEN = 'sc_amen_v1';
const S_ISSUES = 'sc_issues_v1';
const S_FEEDBACK = 'sc_feedback_v1';

export default function AdminPortal({ admin }) {
  // core managed datasets
  const [services, setServices] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(S_SERVICES) || '[]'); }
    catch { return []; }
  });
  const [infra, setInfra] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(S_INFRA) || '[]'); }
    catch { return []; }
  });
  const [amen, setAmen] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(S_AMEN) || '[]'); }
    catch { return []; }
  });

  // citizen-facing data coming from UserPortal
  const [issues, setIssues] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(S_ISSUES) || '[]'); }
    catch { return []; }
  });
  const [feedback, setFeedback] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(S_FEEDBACK) || '[]'); }
    catch { return []; }
  });

  // persist admin editable datasets
  useEffect(() => {
    sessionStorage.setItem(S_SERVICES, JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    sessionStorage.setItem(S_INFRA, JSON.stringify(infra));
  }, [infra]);

  useEffect(() => {
    sessionStorage.setItem(S_AMEN, JSON.stringify(amen));
  }, [amen]);

  // persist status updates and notes for issues / feedback (if modified)
  useEffect(() => {
    sessionStorage.setItem(S_ISSUES, JSON.stringify(issues));
  }, [issues]);

  useEffect(() => {
    sessionStorage.setItem(S_FEEDBACK, JSON.stringify(feedback));
  }, [feedback]);

  const [active, setActive] = useState('overview');
  const [form, setForm] = useState({});
  const [editIdx, setEditIdx] = useState(-1);

  // simple dashboard stats (for viva + quick summary)
  const openIssues = issues.filter(i => (i.status || 'Pending') !== 'Resolved').length;
  const resolvedIssues = issues.filter(i => (i.status || 'Pending') === 'Resolved').length;

  function submitInfra(e) {
    e.preventDefault();
    if (!form.type || !form.location) {
      alert('Type and Location are required');
      return;
    }
    setInfra(prev => {
      if (editIdx >= 0) {
        const cloned = [...prev];
        cloned[editIdx] = form;
        return cloned;
      }
      return [...prev, form];
    });
    setForm({});
    setEditIdx(-1);
  }

  function submitService(e) {
    e.preventDefault();
    if (!form.name) {
      alert('Service name is required');
      return;
    }
    setServices(prev => [...prev, form]);
    setForm({});
  }

  function submitAmen(e) {
    e.preventDefault();
    if (!form.name) {
      alert('Amenity name is required');
      return;
    }
    setAmen(prev => [...prev, form]);
    setForm({});
  }

  function editItem(list, idx) {
    if (list === 'infra') {
      setForm(infra[idx]);
      setEditIdx(idx);
      setActive('infra');
    }
    if (list === 'services') {
      setForm(services[idx]);
      setEditIdx(-1);
      setActive('services');
    }
    if (list === 'amen') {
      setForm(amen[idx]);
      setEditIdx(-1);
      setActive('amen');
    }
  }

  function remove(list, idx) {
    if (!window.confirm('Delete this entry?')) return;
    if (list === 'infra') setInfra(prev => prev.filter((_, i) => i !== idx));
    if (list === 'services') setServices(prev => prev.filter((_, i) => i !== idx));
    if (list === 'amen') setAmen(prev => prev.filter((_, i) => i !== idx));
  }

  function updateIssueStatus(idx, status) {
    setIssues(prev => {
      const cloned = [...prev];
      cloned[idx] = { ...cloned[idx], status };
      return cloned;
    });
  }

  function addIssueNote(idx, note) {
    setIssues(prev => {
      const cloned = [...prev];
      cloned[idx] = { ...cloned[idx], adminNote: note };
      return cloned;
    });
  }

  return (
    <div className="admin-dashboard">
      <aside className="sidebar">
        <div className="sidebar-title">Admin: {admin ? admin.name : ''}</div>
        <ul className="sidebar-list">
          <li
            className={active === 'overview' ? 'active' : ''}
            onClick={() => { setActive('overview'); setForm({}); setEditIdx(-1); }}
          >
            <i className="fa-solid fa-chart-line"></i> Overview
          </li>
          <li
            className={active === 'issues' ? 'active' : ''}
            onClick={() => { setActive('issues'); setForm({}); setEditIdx(-1); }}
          >
            <i className="fa-solid fa-triangle-exclamation"></i> Citizen Issues
          </li>
          <li
            className={active === 'feedback' ? 'active' : ''}
            onClick={() => { setActive('feedback'); setForm({}); setEditIdx(-1); }}
          >
            <i className="fa-solid fa-comments"></i> Feedback
          </li>
          <li
            className={active === 'infra' ? 'active' : ''}
            onClick={() => { setActive('infra'); setForm({}); setEditIdx(-1); }}
          >
            <i className="fa-solid fa-road"></i> Infrastructure
          </li>
          <li
            className={active === 'services' ? 'active' : ''}
            onClick={() => { setActive('services'); setForm({}); setEditIdx(-1); }}
          >
            <i className="fa-solid fa-list"></i> Services
          </li>
          <li
            className={active === 'amen' ? 'active' : ''}
            onClick={() => { setActive('amen'); setForm({}); setEditIdx(-1); }}
          >
            <i className="fa-solid fa-tree"></i> Amenities
          </li>
        </ul>
      </aside>

      <section className="admin-main">
        {active === 'overview' && (
          <div>
            <h2>Dashboard Overview</h2>
            <div className="cards-row">
              <div className="feature-card small">
                <h3>Total Issues</h3>
                <p>{issues.length}</p>
              </div>
              <div className="feature-card small">
                <h3>Open / Pending</h3>
                <p>{openIssues}</p>
              </div>
              <div className="feature-card small">
                <h3>Resolved</h3>
                <p>{resolvedIssues}</p>
              </div>
              <div className="feature-card small">
                <h3>Feedback Received</h3>
                <p>{feedback.length}</p>
              </div>
            </div>
          </div>
        )}

        {active === 'issues' && (
          <div className="manage-section">
            <h2>Citizen Issues</h2>
            <p className="muted">These issues are submitted from the user portal. You can update their status and add internal notes.</p>
            <table className="data-table fancy">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Area</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Admin Note</th>
                </tr>
              </thead>
              <tbody>
                {issues.length === 0 && (
                  <tr>
                    <td className="muted" colSpan="7">No issues submitted yet.</td>
                  </tr>
                )}
                {issues.map((it, i) => {
                  const status = it.status || 'Pending';
                  return (
                    <tr key={i}>
                      <td>{it.name}</td>
                      <td>{it.area}</td>
                      <td>{it.type}</td>
                      <td>{it.description}</td>
                      <td>{it.date ? new Date(it.date).toLocaleString() : '-'}</td>
                      <td>
                        <select
                          value={status}
                          onChange={e => updateIssueStatus(i, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      <td>
                        <input
                          className="note-input"
                          placeholder="Add note"
                          value={it.adminNote || ''}
                          onChange={e => addIssueNote(i, e.target.value)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {active === 'feedback' && (
          <div className="manage-section">
            <h2>Citizen Feedback</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Amenity</th>
                  <th>Rating</th>
                  <th>Comments</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {feedback.length === 0 && (
                  <tr>
                    <td className="muted" colSpan="5">No feedback submitted yet.</td>
                  </tr>
                )}
                {feedback.map((it, i) => (
                  <tr key={i}>
                    <td>{it.name}</td>
                    <td>{it.amenity}</td>
                    <td>{it.rating}</td>
                    <td>{it.comments}</td>
                    <td>{it.date ? new Date(it.date).toLocaleString() : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {active === 'infra' && (
          <div className="manage-section">
            <h2>Manage Infrastructure</h2>
            <form className="form-inline" onSubmit={submitInfra}>
              <input
                placeholder="Type"
                value={form.type || ''}
                onChange={e => setForm({ ...form, type: e.target.value })}
                required
              />
              <input
                placeholder="Location"
                value={form.location || ''}
                onChange={e => setForm({ ...form, location: e.target.value })}
                required
              />
              <input
                placeholder="Status"
                value={form.status || ''}
                onChange={e => setForm({ ...form, status: e.target.value })}
              />
              <input
                placeholder="Last Maintenance (YYYY-MM-DD)"
                value={form.lastMaintenance || ''}
                onChange={e => setForm({ ...form, lastMaintenance: e.target.value })}
              />
              <button className="primary" type="submit">
                {editIdx >= 0 ? 'Update' : 'Add'}
              </button>
            </form>

            <table className="data-table fancy">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Last Maintenance</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {infra.length === 0 && (
                  <tr>
                    <td className="muted" colSpan="5">No entries</td>
                  </tr>
                )}
                {infra.map((it, i) => (
                  <tr key={i}>
                    <td>{it.type}</td>
                    <td>{it.location}</td>
                    <td>{it.status}</td>
                    <td>{it.lastMaintenance}</td>
                    <td>
                      <button
                        className="icon-btn"
                        type="button"
                        onClick={() => editItem('infra', i)}
                      >
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                      <button
                        className="icon-btn danger"
                        type="button"
                        onClick={() => remove('infra', i)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {active === 'services' && (
          <div className="manage-section">
            <h2>Manage Services</h2>
            <form className="form-inline" onSubmit={submitService}>
              <input
                placeholder="Service name"
                value={form.name || ''}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                placeholder="Type"
                value={form.type || ''}
                onChange={e => setForm({ ...form, type: e.target.value })}
              />
              <input
                placeholder="Contact"
                value={form.contact || ''}
                onChange={e => setForm({ ...form, contact: e.target.value })}
              />
              <input
                placeholder="Details"
                value={form.details || ''}
                onChange={e => setForm({ ...form, details: e.target.value })}
              />
              <button className="primary" type="submit">Add</button>
            </form>

            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Contact</th>
                  <th>Details</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.length === 0 && (
                  <tr>
                    <td className="muted" colSpan="5">No services configured.</td>
                  </tr>
                )}
                {services.map((it, i) => (
                  <tr key={i}>
                    <td>{it.name}</td>
                    <td>{it.type}</td>
                    <td>{it.contact}</td>
                    <td>{it.details}</td>
                    <td>
                      <button
                        className="icon-btn danger"
                        type="button"
                        onClick={() => remove('services', i)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {active === 'amen' && (
          <div className="manage-section">
            <h2>Manage Amenities</h2>
            <form className="form-inline" onSubmit={submitAmen}>
              <input
                placeholder="Name"
                value={form.name || ''}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                placeholder="Type"
                value={form.type || ''}
                onChange={e => setForm({ ...form, type: e.target.value })}
              />
              <input
                placeholder="Area"
                value={form.area || ''}
                onChange={e => setForm({ ...form, area: e.target.value })}
              />
              <input
                placeholder="Contact"
                value={form.contact || ''}
                onChange={e => setForm({ ...form, contact: e.target.value })}
              />
              <button className="primary" type="submit">Add</button>
            </form>

            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Area</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {amen.length === 0 && (
                  <tr>
                    <td className="muted" colSpan="5">No amenities configured.</td>
                  </tr>
                )}
                {amen.map((it, i) => (
                  <tr key={i}>
                    <td>{it.name}</td>
                    <td>{it.type}</td>
                    <td>{it.area}</td>
                    <td>{it.contact}</td>
                    <td>
                      <button
                        className="icon-btn danger"
                        type="button"
                        onClick={() => remove('amen', i)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
