# SJBIT Day 2 — Student Guide (Hands-On Labs + 40-Team Pair Project)

Welcome to **Day 2: React Core Mechanics, State, Events, Forms & LocalStorage**!

Inside this `Day 2` folder you have **two workspaces**:

| Folder | When to Use | What It Contains |
| :--- | :--- | :--- |
| **`student/`** | **Morning & Mid-day (8:45 AM – 1:00 PM)** | 10 progressive hands-on React labs (`Mod01`–`Mod10`), `SJBIT_Day2_40_Teams_Hackathon_Projects.xlsx`, and setup scripts |
| **`team_project/`** | **Afternoon Sprint (2:00 PM – 4:15 PM)** | Clean pre-installed React + TypeScript + Vite starter app for your 2-member team project |

> **Prerequisite:** **Node.js (v18+ LTS)** and **VS Code** must be installed.  
> Both `student/` and `team_project/` already have `node_modules` pre-installed—you do **not** need internet unless `node_modules` is missing.

---

## Part 1: Running the 10 Hands-On Labs (`Day 2/student`)

### Windows (PowerShell / VS Code Terminal / Double-Click)
- **Easiest (Double-Click):** Open `Day 2/student/` and double-click **`start_labs.bat`** (or **`setup.bat`** for first-time check).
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
*(Or run `bash setup.sh` to verify dependencies and start.)*

### Where to Write Your Code (`student/`)
1. Turn on **File -> Auto Save** in VS Code.
2. **ONLY edit** the student workspace files inside `student/src/labs/`:
   - `Mod01_StudentWorkspace.tsx` through `Mod10_StudentWorkspace.tsx`
3. Open `http://localhost:5173/?lab=1` (change `1` to `2`...`10` as your trainer gives the unlock PIN).
4. **Do NOT edit** `LabsShell.tsx` or `ModXX_Reference.tsx` / `ModXX_*App.tsx`.

---

## Part 2: Running Your 40-Team Pair Project (`Day 2/team_project`)

1. Find your **Team ID (Team 01 – Team 40)**, **Project Title**, **Member 1 / Member 2 Roles**, and **`localStorage` Key** in:
   - `Day 2/SJBIT_Day2_40_Teams_Hackathon_Projects.xlsx` (right next to this README).
2. **Start the Team Project:**
   - **Windows (Double-Click):** Open `Day 2/team_project/` and double-click **`start_project.bat`** (or **`setup.bat`**).
   - **Windows / Mac / Linux (Terminal):**
     ```bash
     cd team_project
     node ./node_modules/vite/bin/vite.js --open
     ```
     *(Mac/Linux first time if needed: `chmod -R +x node_modules/.bin`)*
3. **Where to Write Your Code (`team_project/`):**
   - Main app entry: `team_project/src/App.tsx`
   - Styles: `team_project/src/index.css`
   - Create reusable components under `team_project/src/components/` (e.g. `ItemCard.tsx`, `StatsBar.tsx`, `ItemForm.tsx`).
4. **2-Hour Time Split (2:00 PM – 4:15 PM, incl. 3:00–3:15 PM Break):**
   - `0:00 – 0:30`: Project setup, layout & reusable Card/Badge components (`Mod 1–2`)
   - `0:30 – 1:15`: `useState` arrays, `e.stopPropagation()` on Delete, search/category filters & stable `key`s (`Mod 3–5`)
   - `1:15 – 1:45`: Controlled form, `.trim()` validation, `localStorage` sync & lifted sibling Stats Bar (`Mod 6–10`)
   - `1:45 – 2:00`: **F5 Refresh Test** (data must survive!) + final production build check:
     - Windows: `npm.cmd run build`
     - Mac/Linux: `npm run build`

---

## Universal Troubleshooting (Windows, Mac & Linux)

| Problem | Fix |
| :--- | :--- |
| **`npm : running scripts is disabled on this system`** (Windows PowerShell) | Use `npm.cmd` instead of `npm`, or run `node ./node_modules/vite/bin/vite.js --open` directly. |
| **`Permission denied` on `vite`** (Mac / Linux) | Run `chmod -R +x node_modules/.bin` once, or use `node ./node_modules/vite/bin/vite.js --open`. |
| **`Cannot find module .../vite.js`** | Make sure your terminal is inside `Day 2/student` or `Day 2/team_project` (not `Day 2/` itself). If `node_modules` is missing, run `npm.cmd install` (Win) or `npm install` (Mac/Linux). |
| **SSL certificate error on College Wi-Fi during `npm install`** | Run `npm config set strict-ssl false` and retry `npm install`. |
| **Changes not showing in browser** | Turn on **VS Code -> File -> Auto Save** (`Ctrl+S` / `Cmd+S`), and verify you are editing the right folder (`student/` vs `team_project/`). |
