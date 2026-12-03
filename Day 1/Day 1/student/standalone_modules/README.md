# SJBIT CSE • Day 1 Standalone Module Code Execution Guide

Welcome to the **SJBIT Advanced Frontend Engineering Workshop (3rd Sem B.E.)** standalone module library.  
Each file in this folder is an **independent, self-contained, and immediately executable TypeScript file**. Students can run each file individually in VS Code to test, inspect, and verify the engineering concepts of each module without needing a web browser!

---

## 🚀 Quick Start: How to Run in VS Code

### Step 1: Open the Project in VS Code
Open the student folder in VS Code:
```text
SJBIT_Advanced_Frontend_Engineering\Day 1\student
```

### Step 2: Open Terminal in VS Code
Press `Ctrl + ~` (or go to **Terminal &rarr; New Terminal** in the top menu).

### Step 3: Run Any Module with 1 Command!

You can run any module using **`npm run mod<Number>`** or using **`npx tsx <filename>`**:

| Module | Topic | Quick npm Command | Direct npx Command |
|---|---|---|---|
| **Module 01** | Modern Web Architecture & Reactive State | `npm run mod1` | `npx tsx standalone_modules/module01_architecture.ts` |
| **Module 02** | ES6 Arrays & Pure Immutability | `npm run mod2` | `npx tsx standalone_modules/module02_immutability.ts` |
| **Module 03** | Asynchronous JS, Promises & Async/Await | `npm run mod3` | `npx tsx standalone_modules/module03_async_portal.ts` |
| **Module 04** | TypeScript Foundations & Structural Types | `npm run mod4` | `npx tsx standalone_modules/module04_typed_registry.ts` |
| **Module 05** | Reusable Generic Repositories (`<T>`) | `npm run mod5` | `npx tsx standalone_modules/module05_generic_repository.ts` |
| **Module 06** | npm, `package.json` & SemVer Resolution | `npm run mod6` | `npx tsx standalone_modules/module06_semver_tooling.ts` |
| **Module 07** | Vite Bundling & Lightning HMR Updates | `npm run mod7` | `npx tsx standalone_modules/module07_vite_hmr.ts` |
| **Module 08** | Git Branching & Conventional Commits | `npm run mod8` | `npx tsx standalone_modules/module08_git_workflow.ts` |
| **Module 09** | React 18 Scaffolding & Typed Props | `npm run mod9` | `npx tsx standalone_modules/module09_app_scaffold.ts` |
| **Module 10** | Grand Finale Capstone & Production Release | `npm run mod10` | `npx tsx standalone_modules/module10_capstone_full.ts` |

---

## 📚 Cumulative Architecture Lineage (How the Files Connect)

Each file builds directly upon the previous ones to create the complete **SJBIT Student Portal Application**:

1. **`module01_architecture.ts`**:
   - Defines the `ComponentNode` blueprint and `VirtualDomTree` renderer.
   - Demonstrates reactive in-memory state dispatch without full-page reloads.

2. **`module02_immutability.ts`**:
   - Extends Module 01 by creating an immutable `StudentDirectoryManager`.
   - Uses array spread `[...list, item]` and `.filter()` to update records without mutating in-place.

3. **`module03_async_portal.ts`**:
   - Extends Modules 01 & 02 by connecting to a simulated remote REST API.
   - Demonstrates `async/await`, `Promise` latency, and error boundary handling via `try/catch/finally`.

4. **`module04_typed_registry.ts`**:
   - Enforces strict TypeScript compile-time contracts (`interface EnrolledStudent`).
   - Introduces literal unions (`'PRESENT' | 'ABSENT' | 'EXCUSED'`) and readonly keys.

5. **`module05_generic_repository.ts`**:
   - Eliminates duplicate code by building a master `GenericRepository<T extends Identifiable>`.
   - Reuses the **exact same** repository and `PaginatedResult<T>` across Students and Courses!

6. **`module06_semver_tooling.ts`**:
   - Parses Semantic Versioning strings (`^18.3.1` vs `~5.5.3`).
   - Evaluates breaking changes vs patch updates to guarantee reproducible builds.

7. **`module07_vite_hmr.ts`**:
   - Simulates on-demand native ESM module resolution.
   - Proves how Hot Module Replacement updates component state in ~18ms vs 30,000ms Webpack builds.

8. **`module08_git_workflow.ts`**:
   - Models the full Git commit history of the Student Portal using Conventional Commits.
   - Simulates feature branching (`feature/*`) and fast-forward merges into `main`.

9. **`module09_app_scaffold.ts`**:
   - Defines strict component props contracts (`WelcomeCardProps`).
   - Simulates `ReactDOM.createRoot` mounting into the `#root` container under `React.StrictMode`.

10. **`module10_capstone_full.ts`**:
    - **The Grand Master File**: Unites all 9 modules into one complete, production-grade engineering pipeline!
    - Runs static type-checking, bundle calculation, Git release, and the 10-point Code Defense rubric!

---

## 🛠️ Troubleshooting

- **Error: `command not found: tsx`**:
  Run with `npx tsx <filename>` or run `npm install` first.
- **PowerShell Execution Policy Error**:
  Run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` in your terminal.
