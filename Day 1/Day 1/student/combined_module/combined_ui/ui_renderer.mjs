export function renderCombinedHtml(cliOutput) {
  const escapeHtml = value => value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SJBIT • Combined Day 1 Module</title>
  <style>
    :root { --navy:#0f172a; --blue:#2563eb; --green:#16a34a; --slate:#64748b; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:'Segoe UI',system-ui,sans-serif; background:#f1f5f9; color:#0f172a; }
    header { background:linear-gradient(135deg,#0f172a,#1e3a5f); color:white; padding:22px 32px; }
    header h1 { margin:6px 0 4px; font-size:24px; }
    header p { margin:0; color:#bfdbfe; }
    .badge { display:inline-block; background:#2563eb; padding:5px 10px; border-radius:999px; font-size:12px; font-weight:800; }
    main { max-width:1180px; margin:auto; padding:24px 28px 40px; }
    .toolbar { display:flex; justify-content:flex-end; margin-bottom:16px; }
    button { border:0; border-radius:8px; padding:10px 15px; font-weight:800; cursor:pointer; }
    .run { background:var(--green); color:white; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:16px; }
    .card { background:white; border:1px solid #dbe4ef; border-radius:14px; padding:18px; box-shadow:0 8px 24px rgba(15,23,42,.05); }
    .card h2 { margin:0 0 12px; font-size:17px; }
    .modules { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
    .module { padding:10px; border-radius:8px; background:#eff6ff; color:#1e40af; font-size:12px; font-weight:800; }
    .student { display:flex; justify-content:space-between; gap:10px; align-items:center; padding:9px 0; border-bottom:1px solid #e2e8f0; }
    .student:last-child { border:0; }
    .status { border-radius:999px; padding:4px 8px; font-size:11px; font-weight:800; background:#dcfce7; color:#166534; }
    .status.absent { background:#fee2e2; color:#991b1b; }
    .status.excused { background:#fef3c7; color:#92400e; }
    .terminal { width:100%; min-height:260px; max-height:420px; overflow:auto; margin:0; border-radius:10px; background:#020617; color:#86efac; padding:16px; font:12.5px/1.55 Consolas,monospace; white-space:pre-wrap; }
    .actions { display:flex; gap:8px; flex-wrap:wrap; }
    .action { background:#e2e8f0; color:#0f172a; }
    .action.primary { background:#2563eb; color:white; }
    .metric { display:flex; justify-content:space-between; margin:8px 0; }
    .metric strong { color:#2563eb; }
    .demo-row { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:9px 0; }
    .tag { border-radius:999px; padding:4px 9px; font-size:11px; font-weight:800; background:#e0e7ff; color:#3730a3; }
    .tag.success { background:#dcfce7; color:#166534; }
    .tag.error { background:#fee2e2; color:#991b1b; }
    input, select { width:100%; border:1px solid #cbd5e1; border-radius:7px; padding:8px; background:white; }
    .mini-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
  </style>
</head>
<body>
  <header>
    <span class="badge">SJBIT • ALL 10 MODULES</span>
    <h1>Combined Day 1 Engineering Module</h1>
    <p>Architecture • Immutability • Async • Types • Generics • Tooling • Vite • Git • React • Capstone</p>
  </header>
  <main>
    <div class="toolbar"><button class="run" onclick="rerunModule()">↻ Re-run Combined Module</button></div>
    <div class="grid">
      <section class="card">
        <h2>1–10 Module Pipeline</h2>
        <div class="modules">
          <div class="module">01 Architecture</div><div class="module">02 Immutability</div>
          <div class="module">03 Async/Await</div><div class="module">04 TypeScript</div>
          <div class="module">05 Generics</div><div class="module">06 SemVer</div>
          <div class="module">07 Vite/HMR</div><div class="module">08 Git</div>
          <div class="module">09 React</div><div class="module">10 Capstone</div>
        </div>
      </section>

      <section class="card">
        <h2>Student Portal Demo</h2>
        <div id="students"></div>
        <div class="actions" style="margin-top:12px">
          <button class="action primary" onclick="boostCgpa()">Boost CGPA</button>
          <button class="action" onclick="toggleAttendance()">Toggle Attendance</button>
          <button class="action" onclick="resetStudents()">Reset</button>
        </div>
      </section>

      <section class="card">
        <h2>Combined Metrics</h2>
        <div id="metrics"></div>
      </section>

      <section class="card">
        <h2>03 Async API + 06 SemVer</h2>
        <div class="demo-row"><span>Cloud request</span><span class="tag" id="asyncStatus">Idle</span></div>
        <button class="action primary" onclick="fetchAsync()">Fetch Students</button>
        <div style="margin-top:12px;font-size:12px;font-weight:800">Incoming version</div>
        <input id="semverInput" value="18.4.0" oninput="checkSemver()" />
        <div class="demo-row"><span>^18.3.1 result</span><span class="tag success" id="semverResult">Accepted</span></div>
      </section>

      <section class="card">
        <h2>04 Types + 05 Generics</h2>
        <div style="font-size:12px;font-weight:800;margin-bottom:5px">Attendance literal union</div>
        <select id="attendanceType" onchange="changeTypeStatus()">
          <option>PRESENT</option><option>ABSENT</option><option>EXCUSED</option><option>INVALID_STATUS</option>
        </select>
        <div class="demo-row"><span>Type guard</span><span class="tag success" id="typeStatus">Valid</span></div>
        <div class="demo-row"><span>Repository</span><span class="tag">GenericRepository&lt;Student&gt;</span></div>
      </section>

      <section class="card">
        <h2>07 Vite/HMR + 08 Git</h2>
        <div class="demo-row"><span>HMR update</span><span class="tag success" id="hmrStatus">18ms • State kept</span></div>
        <button class="action primary" onclick="simulateHmr()">Update Theme</button>
        <div class="demo-row"><span>Current branch</span><span class="tag" id="branchStatus">main</span></div>
        <button class="action" onclick="createFeatureBranch()">Create feature/portal</button>
      </section>

      <section class="card">
        <h2>09 React Mount + 10 Release</h2>
        <div class="demo-row"><span>React root</span><span class="tag success" id="rootStatus">Mounted</span></div>
        <button class="action primary" onclick="toggleReactRoot()">Toggle Mount</button>
        <div class="demo-row"><span>Production pipeline</span><span class="tag success">Ready</span></div>
        <button class="action" onclick="rerunModule()">Run Full Pipeline</button>
      </section>

      <section class="card" style="grid-column:1/-1">
        <h2>Execution Output</h2>
        <pre class="terminal" id="terminal">${escapeHtml(cliOutput)}</pre>
      </section>
    </div>
  </main>
  <script>
    let students = [
      {id:'1JS23CS001',name:'Aditya Rao',department:'CSE',attendance:'PRESENT',cgpa:9.15},
      {id:'1JS23CS002',name:'Bhavana S',department:'ISE',attendance:'PRESENT',cgpa:8.85},
      {id:'1JS23CS003',name:'Chetan Kumar',department:'AI & DS',attendance:'EXCUSED',cgpa:8.42},
      {id:'1JS23CS004',name:'Divya Patel',department:'ECE',attendance:'ABSENT',cgpa:9.50}
    ];

    function render() {
      const list = document.getElementById('students');
      list.innerHTML = students.map(s => {
        const statusClass = s.attendance.toLowerCase() === 'absent' ? 'absent' : s.attendance === 'EXCUSED' ? 'excused' : '';
        return '<div class="student"><div><strong>' + s.name + '</strong><br><small>' + s.id + ' • ' + s.department + '</small></div><div><strong>' + s.cgpa.toFixed(2) + '</strong><br><span class="status ' + statusClass + '">' + s.attendance + '</span></div></div>';
      }).join('');
      const present = students.filter(s => s.attendance === 'PRESENT').length;
      const average = students.reduce((sum,s) => sum + s.cgpa,0) / students.length;
      document.getElementById('metrics').innerHTML = '<div class="metric"><span>Total students</span><strong>' + students.length + '</strong></div><div class="metric"><span>Present</span><strong>' + present + '</strong></div><div class="metric"><span>Average CGPA</span><strong>' + average.toFixed(2) + '</strong></div><div class="metric"><span>Modules combined</span><strong>10 / 10</strong></div>';
    }

    function boostCgpa() {
      students = students.map(s => ({...s, cgpa: +(Math.min(10, s.cgpa + 0.05)).toFixed(2)}));
      render();
    }
    function toggleAttendance() {
      students = students.map((s,index) => index === 0 ? {...s, attendance: s.attendance === 'PRESENT' ? 'ABSENT' : 'PRESENT'} : s);
      render();
    }
    function resetStudents() {
      students = [
        {id:'1JS23CS001',name:'Aditya Rao',department:'CSE',attendance:'PRESENT',cgpa:9.15},
        {id:'1JS23CS002',name:'Bhavana S',department:'ISE',attendance:'PRESENT',cgpa:8.85},
        {id:'1JS23CS003',name:'Chetan Kumar',department:'AI & DS',attendance:'EXCUSED',cgpa:8.42},
        {id:'1JS23CS004',name:'Divya Patel',department:'ECE',attendance:'ABSENT',cgpa:9.50}
      ];
      render();
    }
    async function rerunModule() {
      const terminal = document.getElementById('terminal');
      terminal.textContent = 'Re-running combined module...';
      const response = await fetch('/api/rerun');
      const data = await response.json();
      terminal.textContent = data.output;
    }
    async function fetchAsync() {
      const status = document.getElementById('asyncStatus');
      status.className = 'tag';
      status.textContent = 'Loading...';
      await new Promise(resolve => setTimeout(resolve, 500));
      status.className = 'tag success';
      status.textContent = '200 OK • ' + students.length + ' records';
    }

    function checkSemver() {
      const value = document.getElementById('semverInput').value.trim();
      const result = document.getElementById('semverResult');
      const parts = value.split('.').map(Number);
      if (parts.length !== 3 || parts.some(Number.isNaN)) {
        result.className = 'tag error';
        result.textContent = 'Invalid version';
      } else if (parts[0] === 18 && parts[1] >= 3) {
        result.className = 'tag success';
        result.textContent = 'Accepted by ^18.3.1';
      } else {
        result.className = 'tag error';
        result.textContent = 'Blocked';
      }
    }

    function changeTypeStatus() {
      const value = document.getElementById('attendanceType').value;
      const result = document.getElementById('typeStatus');
      const valid = value === 'PRESENT' || value === 'ABSENT' || value === 'EXCUSED';
      result.className = 'tag ' + (valid ? 'success' : 'error');
      result.textContent = valid ? 'Valid literal' : 'Compile-time error';
      if (valid) students = students.map((student, index) => index === 0 ? {...student, attendance:value} : student);
      render();
    }

    function simulateHmr() {
      const status = document.getElementById('hmrStatus');
      status.className = 'tag success';
      status.textContent = '18ms • Theme updated';
      document.querySelector('header').style.filter = document.querySelector('header').style.filter ? '' : 'hue-rotate(18deg)';
    }

    function createFeatureBranch() {
      document.getElementById('branchStatus').textContent = 'feature/portal';
      document.getElementById('branchStatus').className = 'tag success';
    }

    function toggleReactRoot() {
      const status = document.getElementById('rootStatus');
      const mounted = status.textContent === 'Mounted';
      status.textContent = mounted ? 'Unmounted' : 'Mounted';
      status.className = 'tag ' + (mounted ? 'error' : 'success');
      document.getElementById('students').style.opacity = mounted ? '0.35' : '1';
    }
    render();
  </script>
</body>
</html>`;
}
