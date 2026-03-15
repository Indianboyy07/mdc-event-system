import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const CLOUDINARY_CLOUD = "dhcjmmhnh";
const CLOUDINARY_PRESET = "Event_Image";

export default function CreateEventPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [imgUploading, setImgUploading] = useState(false);
  const [event, setEvent] = useState({
    name: "",
    image: "",
    date: "",
    startTime: "",
    endTime: "",
    venue: "",
    description: "",
    deadlineDate: "",
    deadlineTime: "",
    status: "draft"
  });

  const set = (key, val) => setEvent(prev => ({ ...prev, [key]: val }));

  const handleImageUpload = async (file) => {
    if (!file) return;
    setImgUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_PRESET);
    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/image/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      set("image", data.secure_url);
    } catch (err) {
      console.error("Image upload failed", err);
    }
    setImgUploading(false);
  };

  const handleCreate = async () => {
    if (!event.name || !event.date || !event.startTime) {
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, "events"), {
        ...event,
        createdAt: new Date().toISOString()
      });
      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const filled = (val) => val && val.trim() !== "";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .ce-root {
          min-height: 100vh;
          background: #E7F1FF;
          font-family: 'DM Sans', sans-serif;
          color: #081F5C;
          display: flex;
        }

        /* ── LEFT PANEL ── */
        .ce-left {
          width: 320px;
          min-height: 100vh;
          background: #081F5C;
          position: fixed;
          top: 0; left: 0;
          display: flex;
          flex-direction: column;
          padding: 40px 32px;
          z-index: 10;
        }

        .ce-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: rgba(112,150,209,0.7);
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          margin-bottom: 48px;
          transition: color 0.2s;
          padding: 0;
        }
        .ce-back-btn:hover { color: #7096D1; }

        .ce-left-icon {
          width: 56px; height: 56px;
          background: linear-gradient(135deg, #334EAC, #4F6FE8);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          box-shadow: 0 8px 24px rgba(51,78,172,0.4);
        }

        .ce-left-title {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 14px;
        }

        .ce-left-title span {
          background: linear-gradient(135deg, #7096D1, #A8C4FF);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .ce-left-desc {
          font-size: 14px;
          color: rgba(112,150,209,0.7);
          line-height: 1.7;
          font-weight: 300;
          margin-bottom: 48px;
        }

        /* Progress steps */
        .ce-steps {
          display: flex;
          flex-direction: column;
          gap: 0;
          flex: 1;
        }

        .ce-step {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding-bottom: 28px;
          position: relative;
        }

        .ce-step:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 15px;
          top: 32px;
          width: 1.5px;
          height: calc(100% - 18px);
          background: rgba(112,150,209,0.15);
        }

        .ce-step.done:not(:last-child)::after {
          background: rgba(51,78,172,0.5);
        }

        .ce-step-circle {
          width: 32px; height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
          font-family: 'Plus Jakarta Sans', sans-serif;
          flex-shrink: 0;
          transition: all 0.3s ease;
          border: 1.5px solid rgba(112,150,209,0.2);
          color: rgba(112,150,209,0.5);
          background: transparent;
        }

        .ce-step.done .ce-step-circle {
          background: linear-gradient(135deg, #334EAC, #4F6FE8);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 4px 12px rgba(51,78,172,0.4);
        }

        .ce-step-info {}
        .ce-step-name {
          font-size: 13px;
          font-weight: 600;
          color: rgba(255,255,255,0.4);
          margin-bottom: 2px;
          transition: color 0.3s;
        }
        .ce-step.done .ce-step-name { color: rgba(255,255,255,0.85); }
        .ce-step-hint {
          font-size: 11px;
          color: rgba(112,150,209,0.4);
        }
        .ce-step.done .ce-step-hint { color: rgba(112,150,209,0.6); }

        /* ── RIGHT / FORM ── */
        .ce-right {
          margin-left: 320px;
          flex: 1;
          padding: 48px 56px;
          min-height: 100vh;
        }

        .ce-form-title {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #081F5C;
          margin-bottom: 4px;
        }

        .ce-form-sub {
          font-size: 14px;
          color: #7096D1;
          margin-bottom: 36px;
        }

        /* ── SECTIONS ── */
        .ce-section {
          background: #F8FCFF;
          border: 1px solid #D0E3FF;
          border-radius: 20px;
          padding: 32px;
          margin-bottom: 24px;
          transition: border-color 0.2s ease;
        }

        .ce-section:hover { border-color: #7096D1; }

        .ce-section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          padding-bottom: 18px;
          border-bottom: 1px solid #E7F1FF;
        }

        .ce-section-icon {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: #E7F1FF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }

        .ce-section-title {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: #081F5C;
        }

        .ce-section-sub {
          font-size: 12px;
          color: #7096D1;
          margin-top: 1px;
        }

        /* ── FORM GRID ── */
        .ce-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .ce-grid-1 { display: grid; gap: 20px; }

        .ce-field { display: flex; flex-direction: column; gap: 6px; }

        .ce-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #334EAC;
          font-family: 'Plus Jakarta Sans', sans-serif;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .ce-label-req {
          color: #F87171;
          font-size: 13px;
        }

        .ce-input, .ce-textarea, .ce-select {
          width: 100%;
          padding: 13px 16px;
          background: #fff;
          border: 1.5px solid #D0E3FF;
          border-radius: 12px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          color: #081F5C;
          outline: none;
          transition: all 0.25s ease;
        }

        .ce-input:focus, .ce-textarea:focus, .ce-select:focus {
          border-color: #334EAC;
          box-shadow: 0 0 0 4px rgba(51,78,172,0.08);
          background: #fff;
        }

        .ce-input::placeholder,
        .ce-textarea::placeholder { color: #A8C4FF; }

        .ce-input.has-value,
        .ce-textarea.has-value { border-color: #7096D1; }

        .ce-textarea { resize: vertical; min-height: 100px; line-height: 1.6; }

        /* Image preview */
        .ce-img-preview {
          width: 100%;
          height: 140px;
          border-radius: 12px;
          object-fit: cover;
          margin-top: 10px;
          border: 1.5px solid #D0E3FF;
          display: none;
        }

        .ce-img-preview.show { display: block; }

        /* Image upload area */
        .ce-upload-area {
          width: 100%;
          border: 2px dashed #D0E3FF;
          border-radius: 12px;
          padding: 28px 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.25s ease;
          background: #fff;
          position: relative;
        }

        .ce-upload-area:hover {
          border-color: #334EAC;
          background: #F0F6FF;
        }

        .ce-upload-area.has-img {
          border-style: solid;
          border-color: #7096D1;
          padding: 0;
          overflow: hidden;
        }

        .ce-upload-icon {
          width: 44px; height: 44px;
          background: #E7F1FF;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 12px;
          color: #334EAC;
        }

        .ce-upload-text {
          font-size: 14px; font-weight: 600; color: #334EAC;
          margin-bottom: 4px;
        }

        .ce-upload-sub {
          font-size: 12px; color: #A8C4FF;
        }

        .ce-upload-input {
          position: absolute; inset: 0;
          opacity: 0; cursor: pointer; width: 100%; height: 100%;
        }

        .ce-upload-preview {
          width: 100%; height: 160px;
          object-fit: cover; display: block;
          border-radius: 10px;
        }

        .ce-upload-overlay {
          position: absolute; inset: 0;
          background: rgba(8,31,92,0.5);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.2s;
          border-radius: 10px;
        }

        .ce-upload-area.has-img:hover .ce-upload-overlay { opacity: 1; }

        .ce-upload-change {
          color: #fff; font-size: 13px; font-weight: 600;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 8px; padding: 8px 16px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .ce-uploading {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; padding: 20px;
          font-size: 14px; color: #7096D1;
        }

        /* ── SUBMIT AREA ── */
        .ce-submit-area {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-top: 8px;
        }

        .ce-required-note {
          font-size: 12px;
          color: #7096D1;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .ce-submit-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 36px;
          background: linear-gradient(135deg, #334EAC, #4F6FE8);
          color: #fff;
          border: none;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(51,78,172,0.35);
          position: relative;
          overflow: hidden;
        }

        .ce-submit-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #081F5C, #334EAC);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .ce-submit-btn:hover:not(:disabled)::before { opacity: 1; }
        .ce-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(51,78,172,0.5);
        }
        .ce-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .ce-submit-btn > * { position: relative; z-index: 1; }

        .ce-spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── SUCCESS OVERLAY ── */
        .ce-success {
          position: fixed;
          inset: 0;
          background: rgba(8,31,92,0.6);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          animation: fadeIn 0.3s ease;
        }

        .ce-success-card {
          background: #F8FCFF;
          border-radius: 24px;
          padding: 48px;
          text-align: center;
          max-width: 360px;
          width: 90%;
          animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
        }

        @keyframes popIn {
          from { opacity: 0; transform: scale(0.85); }
          to   { opacity: 1; transform: scale(1); }
        }

        .ce-success-icon {
          width: 72px; height: 72px;
          background: linear-gradient(135deg, #334EAC, #4F6FE8);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 12px 32px rgba(51,78,172,0.35);
        }

        .ce-success-title {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #081F5C;
          margin-bottom: 8px;
        }

        .ce-success-sub {
          font-size: 14px;
          color: #7096D1;
        }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        @media (max-width: 900px) {
          .ce-left { display: none; }
          .ce-right { margin-left: 0; padding: 24px; }
          .ce-grid-2 { grid-template-columns: 1fr; }
        }

        @media (max-width: 768px) {
          .ce-right { padding: 20px 16px; }
          .ce-section { padding: 20px; border-radius: 16px; }
          .ce-section-title { font-size: 14px; }
          .ce-submit-btn, .ce-cancel-btn { padding: 11px 20px; font-size: 13px; }
          .ce-actions { flex-direction: column-reverse; }
          .ce-submit-btn { width: 100%; justify-content: center; }
          .ce-cancel-btn { width: 100%; text-align: center; }
          .ce-mobile-back { display: flex !important; }
        }

        @media (max-width: 480px) {
          .ce-right { padding: 16px 12px; }
          .ce-section { padding: 16px; }
          .ce-input, .ce-textarea { font-size: 14px; padding: 10px 12px; }
        }
      `}</style>

      {success && (
        <div className="ce-success">
          <div className="ce-success-card">
            <div className="ce-success-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h2 className="ce-success-title">Event Created!</h2>
            <p className="ce-success-sub">Redirecting to dashboard...</p>
          </div>
        </div>
      )}

      <div className="ce-root">

        {/* LEFT PANEL */}
        <aside className="ce-left">
          <button className="ce-back-btn" onClick={() => navigate("/dashboard")}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
            </svg>
            Back to Dashboard
          </button>

          <div className="ce-left-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
              <line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/>
            </svg>
          </div>

          <h1 className="ce-left-title">Create a<br /><span>New Event</span></h1>
          <p className="ce-left-desc">Fill in the details below to publish your event and start accepting registrations.</p>

          <div className="ce-steps">
            {[
              { label: "Basic Info", hint: "Name, image, description", check: filled(event.name) },
              { label: "Date & Time", hint: "Schedule your event", check: filled(event.date) && filled(event.startTime) },
              { label: "Location", hint: "Where it's happening", check: filled(event.venue) },
              { label: "Deadline", hint: "Registration cutoff", check: filled(event.deadlineDate) },
            ].map((step, i) => (
              <div key={i} className={`ce-step ${step.check ? "done" : ""}`}>
                <div className="ce-step-circle">
                  {step.check ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : i + 1}
                </div>
                <div className="ce-step-info">
                  <div className="ce-step-name">{step.label}</div>
                  <div className="ce-step-hint">{step.hint}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* RIGHT / FORM */}
        <div className="ce-right">
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              display: "none",
              alignItems: "center",
              gap: "6px",
              background: "none",
              border: "none",
              color: "#334EAC",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
              marginBottom: "16px",
              padding: "0"
            }}
            className="ce-mobile-back"
          >
            ← Back to Dashboard
          </button>
          <h2 className="ce-form-title">Event Details</h2>
          <p className="ce-form-sub">Fields marked with <span style={{color:"#F87171"}}>*</span> are required</p>

          {/* BASIC INFO */}
          <div className="ce-section">
            <div className="ce-section-header">
              <div className="ce-section-icon">✨</div>
              <div>
                <div className="ce-section-title">Basic Information</div>
                <div className="ce-section-sub">Core details about your event</div>
              </div>
            </div>
            <div className="ce-grid-1">
              <div className="ce-field">
                <label className="ce-label">Event Name <span className="ce-label-req">*</span></label>
                <input
                  className={`ce-input ${filled(event.name) ? "has-value" : ""}`}
                  placeholder="e.g. MDC Tech Talk 2025"
                  value={event.name}
                  onChange={e => set("name", e.target.value)}
                />
              </div>
              <div className="ce-field">
                <label className="ce-label">Event Image</label>
                <div className={`ce-upload-area ${filled(event.image) ? "has-img" : ""}`}>
                  {imgUploading ? (
                    <div className="ce-uploading">
                      <div className="ce-spinner" />
                      <span>Uploading image...</span>
                    </div>
                  ) : filled(event.image) ? (
                    <>
                      <img className="ce-upload-preview" src={event.image} alt="preview" />
                      <div className="ce-upload-overlay">
                        <span className="ce-upload-change">📷 Change Image</span>
                      </div>
                      <input
                        className="ce-upload-input"
                        type="file"
                        accept="image/*"
                        onChange={e => handleImageUpload(e.target.files[0])}
                      />
                    </>
                  ) : (
                    <>
                      <div className="ce-upload-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                          <polyline points="21 15 16 10 5 21"/>
                        </svg>
                      </div>
                      <div className="ce-upload-text">Click to upload event image</div>
                      <div className="ce-upload-sub">PNG, JPG, WEBP up to 10MB</div>
                      <input
                        className="ce-upload-input"
                        type="file"
                        accept="image/*"
                        onChange={e => handleImageUpload(e.target.files[0])}
                      />
                    </>
                  )}
                </div>
              </div>
              <div className="ce-field">
                <label className="ce-label">Description</label>
                <textarea
                  className={`ce-textarea ${filled(event.description) ? "has-value" : ""}`}
                  placeholder="Describe what attendees can expect..."
                  value={event.description}
                  onChange={e => set("description", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* DATE & TIME */}
          <div className="ce-section">
            <div className="ce-section-header">
              <div className="ce-section-icon">📅</div>
              <div>
                <div className="ce-section-title">Date & Time</div>
                <div className="ce-section-sub">When will your event take place?</div>
              </div>
            </div>
            <div className="ce-grid-2">
              <div className="ce-field">
                <label className="ce-label">Event Date <span className="ce-label-req">*</span></label>
                <input
                  type="date"
                  className={`ce-input ${filled(event.date) ? "has-value" : ""}`}
                  value={event.date}
                  onChange={e => set("date", e.target.value)}
                />
              </div>
              <div className="ce-field">
                <label className="ce-label">Venue <span className="ce-label-req">*</span></label>
                <input
                  className={`ce-input ${filled(event.venue) ? "has-value" : ""}`}
                  placeholder="e.g. MBA Seminar Hall"
                  value={event.venue}
                  onChange={e => set("venue", e.target.value)}
                />
              </div>
              <div className="ce-field">
                <label className="ce-label">Start Time <span className="ce-label-req">*</span></label>
                <input
                  type="time"
                  className={`ce-input ${filled(event.startTime) ? "has-value" : ""}`}
                  value={event.startTime}
                  onChange={e => set("startTime", e.target.value)}
                />
              </div>
              <div className="ce-field">
                <label className="ce-label">End Time</label>
                <input
                  type="time"
                  className={`ce-input ${filled(event.endTime) ? "has-value" : ""}`}
                  value={event.endTime}
                  onChange={e => set("endTime", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* DEADLINE */}
          <div className="ce-section">
            <div className="ce-section-header">
              <div className="ce-section-icon">⏳</div>
              <div>
                <div className="ce-section-title">Registration Deadline</div>
                <div className="ce-section-sub">Last date to register for this event</div>
              </div>
            </div>
            <div className="ce-grid-2">
              <div className="ce-field">
                <label className="ce-label">Deadline Date</label>
                <input
                  type="date"
                  className={`ce-input ${filled(event.deadlineDate) ? "has-value" : ""}`}
                  value={event.deadlineDate}
                  onChange={e => set("deadlineDate", e.target.value)}
                />
              </div>
              <div className="ce-field">
                <label className="ce-label">Deadline Time</label>
                <input
                  type="time"
                  className={`ce-input ${filled(event.deadlineTime) ? "has-value" : ""}`}
                  value={event.deadlineTime}
                  onChange={e => set("deadlineTime", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* SUBMIT */}
          <div className="ce-submit-area">
            <p className="ce-required-note">
              <span style={{color:"#F87171"}}>*</span> Required fields must be filled
            </p>
            <button
              className="ce-submit-btn"
              onClick={handleCreate}
              disabled={loading || !filled(event.name) || !filled(event.date) || !filled(event.startTime)}
            >
              {loading ? (
                <><div className="ce-spinner" /><span>Creating...</span></>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{position:'relative',zIndex:1}}>
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  <span>Create Event</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}