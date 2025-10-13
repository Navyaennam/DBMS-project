import React, { useState } from 'react';

const initialState = {
  fullName: '',
  email: '',
  phone: '',
  summary: '',
  skills: '',
  education: '',
  experience: '',
  projects: ''
};

const ResumeBuilder = () => {
  const [form, setForm] = useState(initialState);
  const [downloading, setDownloading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => setForm(initialState);

  const handleDownload = async () => {
    // Simple print-to-PDF via browser print dialog
    setDownloading(true);
    setTimeout(() => {
      window.print();
      setDownloading(false);
    }, 200);
  };

  const toBulletList = (text) =>
    text
      .split(/\r?\n|,/) // split by newlines or commas
      .map((s) => s.trim())
      .filter(Boolean);

  return (
    <div className="resume-builder-container">
      <div className="resume-builder-grid">
        <div className="resume-form">
          <h2>Resume Builder</h2>
          <div className="rb-section">
            <label>Full Name</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Jane Doe" />
          </div>
          <div className="rb-row">
            <div className="rb-field">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" />
            </div>
            <div className="rb-field">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 90000 00000" />
            </div>
          </div>

          <div className="rb-section">
            <label>Professional Summary</label>
            <textarea name="summary" value={form.summary} onChange={handleChange} rows={4} placeholder="Brief summary about your volunteering interests and strengths." />
          </div>

          <div className="rb-section">
            <label>Skills (comma or newline separated)</label>
            <textarea name="skills" value={form.skills} onChange={handleChange} rows={3} placeholder="Teamwork, Communication, First Aid, Teaching" />
          </div>

          <div className="rb-section">
            <label>Education</label>
            <textarea name="education" value={form.education} onChange={handleChange} rows={4} placeholder={`B.Sc. in ...\nCollege/University, Year`} />
          </div>

          <div className="rb-section">
            <label>Experience (one per line)</label>
            <textarea name="experience" value={form.experience} onChange={handleChange} rows={5} placeholder={`Volunteer, Organization – Impact / Responsibilities\nIntern, Company – Accomplishment`} />
          </div>

          <div className="rb-section">
            <label>Projects (one per line)</label>
            <textarea name="projects" value={form.projects} onChange={handleChange} rows={4} placeholder={`Project – What you built/achieved`} />
          </div>

          <div className="rb-actions">
            <button onClick={handleDownload} disabled={downloading}>Download / Print</button>
            <button onClick={handleClear} className="secondary">Clear</button>
          </div>
        </div>

        <div className="resume-preview" id="resume-preview">
          <div className="resume-paper">
            <h1>{form.fullName || 'Your Name'}</h1>
            <div className="rb-meta">
              <span>{form.email || 'email@example.com'}</span>
              <span>•</span>
              <span>{form.phone || '+91 00000 00000'}</span>
            </div>

            {form.summary && (
              <section>
                <h3>Summary</h3>
                <p>{form.summary}</p>
              </section>
            )}

            {!!toBulletList(form.skills).length && (
              <section>
                <h3>Skills</h3>
                <ul>
                  {toBulletList(form.skills).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </section>
            )}

            {form.education && (
              <section>
                <h3>Education</h3>
                <p style={{ whiteSpace: 'pre-wrap' }}>{form.education}</p>
              </section>
            )}

            {!!toBulletList(form.experience).length && (
              <section>
                <h3>Experience</h3>
                <ul>
                  {toBulletList(form.experience).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </section>
            )}

            {!!toBulletList(form.projects).length && (
              <section>
                <h3>Projects</h3>
                <ul>
                  {toBulletList(form.projects).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .resume-builder-container { padding: 20px; }
        .resume-builder-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; }
        .resume-form { background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 16px; }
        .resume-form h2 { margin: 0 0 12px; }
        .rb-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .rb-field label, .rb-section label { display: block; font-weight: 600; margin-bottom: 6px; }
        .rb-field input, .rb-section input, .rb-section textarea { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
        .rb-section { margin: 12px 0; }
        .rb-actions { display: flex; gap: 12px; margin-top: 16px; }
        .rb-actions button { padding: 8px 12px; border: none; border-radius: 6px; cursor: pointer; background: #0d6efd; color: #fff; }
        .rb-actions button.secondary { background: #6c757d; }

        .resume-preview { position: sticky; top: 12px; }
        .resume-paper { background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 20px; }
        .resume-paper h1 { margin: 0; font-size: 24px; }
        .rb-meta { color: #555; display: flex; gap: 8px; margin: 6px 0 16px; }
        .resume-paper section { margin: 12px 0; }
        .resume-paper h3 { margin: 0 0 8px; font-size: 16px; text-transform: uppercase; letter-spacing: .5px; }
        .resume-paper ul { margin: 0; padding-left: 18px; }

        @media print {
          body * { visibility: hidden; }
          #resume-preview, #resume-preview * { visibility: visible; }
          #resume-preview { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ResumeBuilder;
