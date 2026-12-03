# 🎓 SJBIT CSE (3rd Sem) • Day 1 Student Workspace
## Modern Frontend Foundations, TypeScript & React Architecture
*Delivered in Partnership with ParvaM Consul-tech Pvt. Ltd.*

Welcome to **Day 1**! This folder contains everything you need for today's live training, VS Code terminal labs, and the 40-Team Pair Engineering Hackathon.

---

## 🚀 1. Quick Setup & Launch (First Time)

### Windows Users (1-Click Launch):
1. Extract this folder anywhere on your computer (e.g., `Desktop\SJBIT_Day1_Student`).
2. Double-click **`setup.bat`** (first time) or **`run.bat`** (after setup).
3. Your browser will open automatically at `http://localhost:5171/`.

### VS Code Terminal Users (Windows / Mac / Linux):
1. Open this folder in **VS Code** (`File` &rarr; `Open Folder`).
2. Open Terminal (`Ctrl + ~`).
3. Install packages (only needed if `node_modules` wasn't included in your zip):
   ```bash
   npm install
   ```
4. Launch the interactive visual learning app:
   ```bash
   npm run dev
   ```

---

## 💻 2. Afternoon Lab: Run Every Module (Terminal + Live Browser UI)

During the second half of today's session, running **`npm run mod1`** through **`npm run mod10`** in VS Code Terminal will:
1. Execute the standalone TypeScript file directly in your **VS Code Terminal** (`standalone_modules/moduleXX_*.ts`).
2. Automatically open your **Browser** directly to that module's **Code Walkthrough + How It Works Breakdown + Live Running UI** (`http://localhost:5171/?mod=X&page=2`)!

| Command | Module & Topic | Standalone File Path |
|---|---|---|
| `npm run mod1` | **Module 01:** Modern Web Architecture & Virtual DOM | `standalone_modules/module01_architecture.ts` |
| `npm run mod2` | **Module 02:** ES6 Arrays & Pure Immutability | `standalone_modules/module02_immutability.ts` |
| `npm run mod3` | **Module 03:** Async JS, Promises & Async/Await | `standalone_modules/module03_async_portal.ts` |
| `npm run mod4` | **Module 04:** TypeScript Types & Structural Contracts | `standalone_modules/module04_typed_registry.ts` |
| `npm run mod5` | **Module 05:** Reusable Generic Repositories (`<T>`) | `standalone_modules/module05_generic_repository.ts` |
| `npm run mod6` | **Module 06:** npm Ecosystem & SemVer Versioning | `standalone_modules/module06_semver_tooling.ts` |
| `npm run mod7` | **Module 07:** Vite Bundling & Lightning HMR | `standalone_modules/module07_vite_hmr.ts` |
| `npm run mod8` | **Module 08:** Git Branching & Conventional Commits | `standalone_modules/module08_git_workflow.ts` |
| `npm run mod9` | **Module 09:** React 18 Scaffolding & Typed Props | `standalone_modules/module09_app_scaffold.ts` |
| `npm run mod10` | **Module 10:** Grand Finale Capstone Pipeline | `standalone_modules/module10_capstone_full.ts` |

*(See [`standalone_modules/README.md`](standalone_modules/README.md) for detailed explanations of how the 10 modules connect!)*

---

## 🏆 3. Day 1 Pair Hackathon (40 Teams • 2 Members Each)

1. Find your assigned Team Number (`Team 01` to `Team 40`) and project problem statement in:
   - **`DAY_1_40_TEAMS_HACKATHON_PROJECT.md`** *(or open `SJBIT_Day1_40_Teams_Hackathon_Projects.xlsx`)*
2. Test the working pair engineering templates right now:
   ```bash
   npm run hackathon:pair
   ```
3. Split the work cleanly between both partners inside `src/modules/day1_hackathon/`:
   - **Member 1 (Lead System Architect):** Create `team_<XX>_core.ts` (Modules 02, 04, 05, 08: Strict Interfaces, `GenericRepository<T>`, Pure Spread Logic).
   - **Member 2 (Verification & Async UI Engineer):** Create `team_<XX>_app.ts` (Modules 01, 03, 06, 07, 09, 10: Async Promise Fetcher, `UiNode` VDOM Tree, `DashboardProps`, Live Pipeline Demo).
4. Verify your final combined project:
   ```bash
   npx tsx src/modules/day1_hackathon/team_<XX>_app.ts
   npm run build
   ```

---

## 🛠️ Common Lab Troubleshooting

- **"Execution of scripts is disabled on this system" (Windows PowerShell):**
  Run this once in VS Code Terminal:
  ```powershell
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
  ```
  *(Or click the `+` dropdown in VS Code Terminal and choose **Command Prompt** instead of PowerShell).*
- **"tsx is not recognized" / module not found:**
  Run `npm install` in the terminal first.
