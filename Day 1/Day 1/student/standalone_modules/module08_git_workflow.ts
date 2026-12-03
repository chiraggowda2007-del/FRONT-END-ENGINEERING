// ============================================================================
// SJBIT Computer Science Engineering • 3rd Sem B.E. (2026)
// Day 1 — Module 08: Git Version Control: Branching, PRs & Conventional Commits
// Cumulative File: Tracks the entire commit history of Modules 01 through 07!
// How to run: npx tsx standalone_modules/module08_git_workflow.ts
// ============================================================================

export type CommitType = 'feat' | 'fix' | 'docs' | 'refactor' | 'test' | 'chore';

export interface GitCommit {
  hash: string;
  type: CommitType;
  scope: string;
  message: string;
  author: string;
  timestamp: string;
  branch: string;
}

export class GitRepositorySimulator {
  private commits: GitCommit[] = [];
  private currentBranch: string = 'main';

  constructor(initialHistory: GitCommit[] = []) {
    this.commits = [...initialHistory];
  }

  // 1. Conventional Commit Factory
  public commit(type: CommitType, scope: string, message: string, author: string): GitCommit {
    const hash = Math.random().toString(16).substring(2, 9);
    const newCommit: GitCommit = {
      hash,
      type,
      scope,
      message,
      author,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      branch: this.currentBranch
    };
    this.commits.unshift(newCommit);
    console.log(`[COMMIT] [${newCommit.branch} ${newCommit.hash}] ${type}(${scope}): ${message}`);
    return newCommit;
  }

  // 2. Branch Switcher
  public checkout(branchName: string): void {
    this.currentBranch = branchName;
    console.log(`[GIT] Switched to branch '${branchName}'`);
  }

  // 3. Fast-Forward Merge
  public merge(featureBranch: string): void {
    console.log(`[GIT MERGE] Merging branch '${featureBranch}' into '${this.currentBranch}'...`);
    this.commits.forEach(c => {
      if (c.branch === featureBranch) {
        c.branch = this.currentBranch;
      }
    });
    console.log(`✓ Fast-forward merge successful. HEAD is now at latest commit.`);
  }

  public getCommitLog(): GitCommit[] {
    return this.commits;
  }
}

// ----------------------------------------------------------------------------
// Standalone VS Code Execution
// ----------------------------------------------------------------------------
console.log('='.repeat(75));
console.log('🎓 SJBIT DAY 1 • MODULE 08: GIT VERSION CONTROL & CONVENTIONAL COMMITS');
console.log('(Extends Modules 01-07: Full Cryptographic Commit History of our Portal)');
console.log('='.repeat(75));

// 1. Initialize Git Repo with Cumulative Milestones 01 to 07
const repo = new GitRepositorySimulator([
  { hash: 'a1b2c3d', type: 'feat', scope: 'tracker', message: 'implement student attendance tracker (Mod 01)', author: 'Aditya Rao', timestamp: '09:30 AM', branch: 'main' },
  { hash: 'e4f5g6h', type: 'feat', scope: 'directory', message: 'add immutable student roster & filters (Mod 02)', author: 'Bhavana S', timestamp: '10:45 AM', branch: 'main' },
  { hash: 'i7j8k9l', type: 'feat', scope: 'async', message: 'connect cloud REST APIs with error boundaries (Mod 03)', author: 'Chetan K', timestamp: '11:20 AM', branch: 'main' },
  { hash: 'm0n1o2p', type: 'feat', scope: 'types', message: 'enforce strict TypeScript structural contracts (Mod 04)', author: 'Divya P', timestamp: '01:15 PM', branch: 'main' },
  { hash: 'q3r4s5t', type: 'feat', scope: 'generics', message: 'implement GenericRepository<T> & pagination (Mod 05)', author: 'Eshan G', timestamp: '02:30 PM', branch: 'main' },
  { hash: 'u6v7w8x', type: 'chore', scope: 'tooling', message: 'lock package.json dependencies and SemVer (Mod 06)', author: 'Aditya Rao', timestamp: '03:10 PM', branch: 'main' },
  { hash: 'y9z0a1b', type: 'chore', scope: 'vite', message: 'configure lightning HMR & path aliases (Mod 07)', author: 'Trainer Lead', timestamp: '04:00 PM', branch: 'main' }
]);

console.log('\n--- 1. Simulating Feature Branch & Pull Request Flow ---');
repo.checkout('feature/attendance-export');
repo.commit('feat', 'export', 'add export attendance roster to CSV format', 'Student Engineer');
repo.checkout('main');
repo.merge('feature/attendance-export');

console.log('\n--- 2. Executing git log --oneline --graph ---');
repo.getCommitLog().forEach(c => {
  console.log(`* \x1b[33m${c.hash}\x1b[0m [\x1b[36m${c.branch}\x1b[0m] \x1b[32m${c.type}(${c.scope})\x1b[0m: ${c.message} (\x1b[90m${c.author}\x1b[0m)`);
});

console.log('='.repeat(75));
console.log('🎉 Module 08 Execution Complete!\n');
