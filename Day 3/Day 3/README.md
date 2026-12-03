# SJBIT Day 3 — Student Guide (Labs + 40-Team Pair Project)

Welcome to **Day 3: Routing, APIs, Custom Hooks & Tailwind Responsive UI**!

Inside this `Day 3` folder you have **two workspaces**:

| Folder | When to Use | What It Contains |
| :--- | :--- | :--- |
| **`student/`** | **Morning & Mid-day (8:45 AM – 1:00 PM)** | 10 progressive hands-on React labs (`Mod01`–`Mod10`) with offline Tailwind CSS |
| **`team_project/`** | **Afternoon Sprint (2:00 PM – 4:15 PM)** | Clean pre-installed React + TypeScript + Vite starter app for your 2-member team project |

> **Prerequisite:** **Node.js (v18+ LTS)** and **VS Code**.  
> Both `student/` and `team_project/` already have `node_modules` pre-installed and **offline Tailwind utility classes** enabled in `src/index.css`.

---

## Part 1: Running the 10 Hands-On Labs (`Day 3/student`)

### Windows (PowerShell / VS Code Terminal / Double-Click)
- **Easiest (Double-Click):** Open `Day 3/student/` and double-click **`start_labs.bat`** (or **`setup.bat`**).
- **Terminal Command (Works even if PowerShell blocks `npm`):**
  ```powershell
  cd student
  node ./node_modules/vite/bin/vite.js --open /?lab=1
  ```

### Mac / Linux
```bash
cd student
chmod -R +x node_modules/.bin
node ./node_modules/vite/bin/vite.js --open /?lab=1
```

### Where to Write Your Code (`student/`)
1. Turn on **File -> Auto Save** in VS Code.
2. **ONLY edit** `student/src/labs/Mod01_StudentWorkspace.tsx` through `Mod10_StudentWorkspace.tsx`.
3. Follow the 3 tabs in your browser: **1. Understand** → **2. Try Working Example** → **3. Your Coding Task & Unlock**.
4. Show your working output to your trainer to get your **Student Request Code** unlocked!

---

## Part 2: Running Your 40-Team Pair Project (`Day 3/team_project`)

1. Find your **Team ID (Team 01 – Team 40)** and **Project Title** in:
   - `Day 3/SJBIT_Day3_40_Teams_Hackathon_Projects.xlsx`
2. **Start the Team Project:**
   - **Windows (Double-Click):** Open `Day 3/team_project/` and double-click **`start_project.bat`**.
   - **Windows / Mac / Linux (Terminal):**
     ```bash
     cd team_project
     node ./node_modules/vite/bin/vite.js --open
     ```
3. **Where to Write Your Code (`team_project/`):**
   - `team_project/src/App.tsx` and `team_project/src/components/`
   - Real Tailwind utility classes (`flex`, `grid`, `grid-cols-1`, `md:grid-cols-2`, `lg:grid-cols-3`, `p-6`, `rounded-2xl`, `bg-blue-600`, `hover:bg-blue-700`, etc.) are already enabled offline in `src/index.css`!
4. **Final Build Check:**
   - Windows: `npm.cmd run build`
   - Mac/Linux: `npm run build`

---

## Universal Troubleshooting (Windows, Mac & Linux)

| Problem | Fix |
| :--- | :--- |
| **`npm : running scripts is disabled on this system`** | Use `npm.cmd` instead of `npm`, or run `node ./node_modules/vite/bin/vite.js --open` directly. |
| **`Permission denied` on `vite`** (Mac / Linux) | Run `chmod -R +x node_modules/.bin` once. |
| **SSL error during `npm install`** | Run `npm config set strict-ssl false` (already pre-installed in `Day 3`!). |
