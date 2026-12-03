import React, { useRef, useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 07 — YOUR TASK WORKSPACE (INITIALLY BLANK)
//
// 📌 INSTRUCTIONS:
// 1. Keep the browser open (DO NOT re-run commands — Vite updates on Ctrl + S!).
// 2. Look at `src/labs/Mod07_EventRegistrationApp.tsx` above.
// 3. Build your OWN Controlled Multi-Input Form right here using:
//    • A form state object with at least 3 inputs (e.g., text input, select, checkbox)
//    • ONE shared `handleChange` using `[target.name]: value`
//    • `onSubmit` with `e.preventDefault()`, adding to a list and resetting the form!
//
// 💡 SCENARIO IDEAS:
//    • "Hostel Mess Feedback Form" (Student Name, Meal Type select, Rating 1-5, Comments)
//    • "College Bus Pass Application" (Name, Route select, Semester, Submit -> Pass Card)
// 4. Press Ctrl + S in VS Code — call your Trainer to verify & unlock Module 08!
// ============================================================================

interface BusPassForm {
  name: string;
  usn: string;
  branch: 'CSE' | 'ISE' | 'ECE' | 'AIML' | 'MECH';
  year: '1st Year' | '2nd Year' | '3rd Year' | '4th Year';
  route: string;
  boardingStop: string;
  twoWay: boolean;
  photo: string;
}

interface IssuedPass extends BusPassForm {
  id: number;
  passNo: string;
}

const INITIAL_FORM: BusPassForm = {
  name: '',
  usn: '',
  branch: 'CSE',
  year: '2nd Year',
  route: 'Route 01: Kengeri — SJBIT',
  boardingStop: '',
  twoWay: true,
  photo: ''
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '8px 10px',
  borderRadius: '6px',
  border: '1px solid #94a3b8',
  fontSize: '13px',
  boxSizing: 'border-box'
};

const labelStyle: React.CSSProperties = {
  fontSize: '12px',
  fontWeight: 700,
  color: '#334155',
  display: 'block',
  marginBottom: '4px'
};

export const Mod07_StudentWorkspace: React.FC = () => {
  const [form, setForm] = useState<BusPassForm>(INITIAL_FORM);
  const [passes, setPasses] = useState<IssuedPass[]>([
    {
      id: 1,
      passNo: 'SJBIT-BP-101',
      name: 'Ananya Rao',
      usn: '1JB24CS012',
      branch: 'CSE',
      year: '2nd Year',
      route: 'Route 01: Kengeri — SJBIT',
      boardingStop: 'Kengeri Satellite Town',
      twoWay: true,
      photo: ''
    }
  ]);
  const [selectedId, setSelectedId] = useState<number>(1);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // Shared handler for text, select, checkbox, and photo upload
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target;

    if (target instanceof HTMLInputElement && target.type === 'file') {
      const file = target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        setForm((prev) => ({ ...prev, [target.name]: String(reader.result || '') }));
      };
      reader.readAsDataURL(file);
      return;
    }

    const value =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked
        : target.value;

    setForm((prev) => ({ ...prev, [target.name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.usn.trim()) return;

    const newPass: IssuedPass = {
      ...form,
      id: Date.now(),
      passNo: `SJBIT-BP-${101 + passes.length}`
    };

    setPasses((prev) => [newPass, ...prev]);
    setSelectedId(newPass.id);
    setForm(INITIAL_FORM);
    if (fileRef.current) fileRef.current.value = '';
  };

  const activePass = passes.find((p) => p.id === selectedId) ?? passes[0];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '16px',
        alignItems: 'start'
      }}
    >
      {/* Left: Bus Pass Application Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '10px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>
          🚌 SJBIT College Bus Pass Application
        </div>

        <div>
          <label style={labelStyle}>Student Name *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Chirag Gowda"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div>
            <label style={labelStyle}>USN *</label>
            <input
              type="text"
              name="usn"
              value={form.usn}
              onChange={handleChange}
              placeholder="1JB24CS001"
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Branch</label>
            <select name="branch" value={form.branch} onChange={handleChange} style={inputStyle}>
              <option value="CSE">CSE</option>
              <option value="ISE">ISE</option>
              <option value="ECE">ECE</option>
              <option value="AIML">AIML</option>
              <option value="MECH">MECH</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div>
            <label style={labelStyle}>Year</label>
            <select name="year" value={form.year} onChange={handleChange} style={inputStyle}>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          <div>
            <label style={labelStyle}>Boarding Stop</label>
            <input
              type="text"
              name="boardingStop"
              value={form.boardingStop}
              onChange={handleChange}
              placeholder="e.g. RR Nagar Gate"
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Bus Route</label>
          <select name="route" value={form.route} onChange={handleChange} style={inputStyle}>
            <option value="Route 01: Kengeri — SJBIT">Route 01: Kengeri — SJBIT</option>
            <option value="Route 02: Banashankari — SJBIT">Route 02: Banashankari — SJBIT</option>
            <option value="Route 03: Vijayanagar — SJBIT">Route 03: Vijayanagar — SJBIT</option>
            <option value="Route 04: Electronic City — SJBIT">Route 04: Electronic City — SJBIT</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Student Photo</label>
          <input
            ref={fileRef}
            type="file"
            name="photo"
            accept="image/*"
            onChange={handleChange}
            style={{ fontSize: '12px', width: '100%' }}
          />
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600 }}>
          <input type="checkbox" name="twoWay" checked={form.twoWay} onChange={handleChange} />
          Two-Way Pass (Morning + Evening)
        </label>

        <button
          type="submit"
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#1d4ed8',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13.5px',
            cursor: 'pointer'
          }}
        >
          🪪 Generate Bus Pass Card
        </button>
      </form>

      {/* Right: Bus Pass Card Preview + Issued Passes List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {activePass && (
          <div
            style={{
              background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
              color: '#ffffff',
              borderRadius: '14px',
              padding: '16px',
              boxShadow: '0 8px 20px rgba(15, 23, 42, 0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '8px', marginBottom: '12px' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#93c5fd', fontWeight: 700 }}>SJB INSTITUTE OF TECHNOLOGY</div>
                <div style={{ fontSize: '15px', fontWeight: 800 }}>🚌 STUDENT BUS PASS</div>
              </div>
              <span style={{ backgroundColor: '#22c55e', color: '#052e16', fontSize: '11px', fontWeight: 800, padding: '3px 8px', borderRadius: '999px' }}>
                {activePass.passNo}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
              {activePass.photo ? (
                <img
                  src={activePass.photo}
                  alt={activePass.name}
                  style={{ width: '78px', height: '90px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #93c5fd', flexShrink: 0 }}
                />
              ) : (
                <div style={{ width: '78px', height: '90px', borderRadius: '8px', border: '2px dashed #93c5fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', backgroundColor: 'rgba(255,255,255,0.08)', flexShrink: 0 }}>
                  🎓
                </div>
              )}

              <div style={{ fontSize: '12.5px', lineHeight: 1.6 }}>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>{activePass.name}</div>
                <div><strong>USN:</strong> {activePass.usn}</div>
                <div><strong>Dept / Year:</strong> {activePass.branch} • {activePass.year}</div>
                <div><strong>Route:</strong> {activePass.route}</div>
                <div><strong>Stop:</strong> {activePass.boardingStop || 'Main Stop'} ({activePass.twoWay ? 'Two-Way' : 'One-Way'})</div>
              </div>
            </div>
          </div>
        )}

        {/* Issued Passes List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <strong style={{ fontSize: '13px', color: '#0f172a' }}>
            Issued Bus Passes ({passes.length}) — click to view card:
          </strong>
          {passes.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '8px',
                border: p.id === activePass?.id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                backgroundColor: p.id === activePass?.id ? '#eff6ff' : '#ffffff',
                cursor: 'pointer',
                fontSize: '12.5px',
                color: '#0f172a'
              }}
            >
              <strong>{p.passNo}</strong> — {p.name} ({p.branch}, {p.year}) • {p.route}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
