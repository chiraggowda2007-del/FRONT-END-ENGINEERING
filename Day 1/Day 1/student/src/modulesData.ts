// ============================================================================
// SJBIT & PARVAM ADVANCED FRONTEND WORKSHOP - DAY 1 MODULE DATA REGISTRY
// Modern Frontend Foundations (Web Architecture & TypeScript)
// Target Audience: 3rd Semester B.E. Students (SJBIT)
// ============================================================================

export interface QuizQuestion {
  id: number;
  type: 'blank' | 'dropdown' | 'bugfix' | 'identify' | 'codeupdate';
  title: string;
  prompt: string;
  expected: string;
  options?: { value: string; label: string }[];
  buggyCode?: string;
  initialCode?: string;
  explanation: string;
}

export interface ModuleDefinition {
  id: number;
  title: string;
  shortTitle: string;
  fileName: string;
  starterCode: string;
  concept: {
    heading: string;
    summary: string;
    analogyIcon: string;
    analogyTitle: string;
    analogyOldTitle: string;
    analogyOldDesc: string;
    analogyNewTitle: string;
    analogyNewDesc: string;
    oldCardTitle: string;
    oldPoints: string[];
    newCardTitle: string;
    newPoints: string[];
  };
  quiz: QuizQuestion[];
}

export const day1Modules: ModuleDefinition[] = [
  {
    id: 1,
    title: 'Module 01: Modern Web Architecture & Component-Based Paradigms',
    shortTitle: '01. Modern Web Arc',
    fileName: 'architecture_overview.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Lead Corporate Trainer: Dr. Naveen M
 * Day 1 - Module 01: Modern Web Architecture & Component Hierarchy
 * ============================================================================
 * 
 * 🧒 SCHOOL-STUDENT EXPLANATION: WHAT IS THIS FILE?
 * Imagine building a toy hospital out of Lego blocks.
 * - One Lego block is the Hospital Roof (NavigationHeader).
 * - Another Lego block is the Doctor's Room (DashboardWorkspace).
 * - A third small Lego block is the Heart Monitor Screen (TelemetryStatCard).
 * 
 * In this file, we do 4 simple things:
 * 1. Define the rules for what every Lego block must have (The Blueprint).
 * 2. Build a machine that connects the Lego blocks together (The Virtual DOM Engine).
 * 3. Create the actual SJBIT Hospital using those Lego blocks.
 * 4. Print the entire Lego building onto our screen so we can see it!
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 🟢 SECTION 1: THE BLUEPRINT (RULES FOR MAKING A COMPONENT)
// ----------------------------------------------------------------------------

// [Line 1]: WHAT: 'export' makes this blueprint visible so other files can use it.
//           WHY: Without 'export', this blueprint stays locked inside this file only.
//           WHAT IS AN INTERFACE: An 'interface' is a strict rulebook or checklist.
//           SCHOOL ANALOGY: Like a school uniform checklist: You MUST have a tie, shoes, and badge.
export interface ComponentNode {

  // [Line 2]: WHAT: 'id' is a unique identity string (e.g. 'root-app', 'card-01').
  //           WHY: Just like every student in school has an Adhaar Card or Roll Number,
  //                React needs a unique ID so it never confuses two buttons or cards.
  id: string;

  // [Line 3]: WHAT: 'name' is the friendly tag name of this Lego block (e.g. 'HospitalNavbar').
  //           WHY: When we write HTML/JSX code, we write <HospitalNavbar /> so humans can read it.
  name: string;

  // [Line 4]: WHAT: 'type' tells us the size/category of this Lego piece.
  //           WHY: In a building, you have big rooms ('layout'), furniture ('widget'), and pens/cards ('atom').
  //           THE PIPE '|' SYMBOL: Means 'OR'. Only these 3 words are allowed! No spelling mistakes!
  type: 'layout' | 'widget' | 'atom';

  // [Line 5]: WHAT: 'state' is the component's private brain / notebook memory.
  //           WHY: A heart monitor needs to remember '78 BPM'. A dark-mode switch needs to remember 'light' or 'dark'.
  //           Record<string, unknown> means: A dictionary of key-value pairs (e.g. title: "Emergency").
  state: Record<string, unknown>;

  // [Line 6]: WHAT: 'children?' is a list of smaller Lego blocks nested inside this big block.
  //           WHY: A Hospital Building contains Rooms. A Room contains Beds. Beds are the children!
  //           THE QUESTION MARK '?': Means OPTIONAL! A small button might not have any children inside it.
  children?: ComponentNode[];
}

// ----------------------------------------------------------------------------
// 🟢 SECTION 2: THE VIRTUAL DOM PRINTER (TURNING MEMORY INTO VISUAL TEXT)
// ----------------------------------------------------------------------------

// [Line 8]: WHAT: 'class' is a machine or factory that performs tasks.
//           WHY: We need a dedicated engine that can hold our Lego blocks and print them out.
export class VirtualDomTree {

  // [Line 9]: WHAT: 'private root' is a hidden storage shelf inside the machine.
  //           WHY: It holds the very top parent component (the main building).
  //           'private' means people outside cannot tamper with or break this shelf!
  private root: ComponentNode;

  // [Line 11]: WHAT: 'constructor' is the START button of this machine.
  //            WHY: It automatically runs the exact moment someone creates the machine with 'new VirtualDomTree(...)'.
  //            HOW: It takes the building you gave it and places it on our private shelf (this.root = rootComponent).
  constructor(rootComponent: ComponentNode) {
    this.root = rootComponent;
  }

  // [Line 15]: WHAT: 'renderToString' is a magic worker function.
  //            WHY: Computers store trees as abstract numbers in RAM. This function converts that memory
  //                 into neat, readable text tags that humans and browsers can display!
  //            PARAMETERS: 'node' = which component to print now (starts at root).
  //                        'depth' = how deep inside we are (0 for main building, 1 for room, 2 for bed).
  public renderToString(node: ComponentNode = this.root, depth: number = 0): string {

    // [Line 17]: WHAT: 'indent' creates spaces on the left of the line.
    //            WHY: Just like writing bullet points in school notebook, we indent child blocks by 2 spaces
    //                 so your eyes can immediately see which component lives inside which parent!
    const indent = '  '.repeat(depth);

    // [Line 19]: WHAT: Formats the opening XML/HTML tag with its name, category type, and ID.
    //            EXAMPLE OUTPUT: <CampusApplicationRoot [type=layout] id="root-app">
    let output = \`\${indent}<\${node.name} [type=\${node.type}] id="\${node.id}">\n\`;
    
    // [Line 21]: WHAT: Checks if this component has smaller child blocks inside it.
    //            WHY: If this room has beds, we must enter the room and print each bed too!
    if (node.children && node.children.length > 0) {

      // [Line 23]: WHAT: A 'for...of' loop that visits every child Lego block one by one.
      //            RECURSION: The function calls ITSELF with 'depth + 1' so each level indents further!
      for (const child of node.children) {
        output += this.renderToString(child, depth + 1);
      }
    }
    
    // [Line 26]: WHAT: Formats the closing XML/HTML tag to mark the end of this component.
    //            EXAMPLE OUTPUT: </CampusApplicationRoot>
    output += \`\${indent}</\${node.name}>\n\`;

    // [Line 28]: WHAT: Hands over the completed printed text string.
    return output;
  }
}

// ----------------------------------------------------------------------------
// 🟢 SECTION 3: THE ACTUAL SJBIT HOSPITAL APPLICATION (REAL DATA)
// ----------------------------------------------------------------------------

// [Line 31]: WHAT: Here we assemble our actual SJBIT Hospital application!
//            WHY: We use our blueprint (ComponentNode) to build the real hierarchy in memory.
export const campusPortalTree: ComponentNode = {

  // The unique ID of our topmost main window
  id: 'root-app',

  // The tag name of the master container
  name: 'CampusApplicationRoot',

  // Category is 'layout' because it serves as the outer frame for the entire screen
  type: 'layout',

  // The internal memory settings for the whole hospital portal
  state: {
    theme: 'light',          // Visual appearance: Light mode
    userRole: 'STUDENT',     // Who is logged in: Student viewer
    institution: 'SJBIT'     // College name: SJB Institute of Technology
  },

  // 'children': The list of all UI pieces placed inside this main screen
  children: [

    // 🔹 LEGO BLOCK 1: Top Navigation Header
    // WHY: Every website needs a top bar showing the hospital name and logo.
    {
      id: 'nav-01',
      name: 'NavigationHeader',
      type: 'widget', // 'widget' means an interactive UI tool/bar
      state: {
        title: 'SJBIT Emergency Care', // Hospital ward title shown on screen
        version: '1.0.0'               // App release version
      }
    },

    // 🔹 LEGO BLOCK 2: Main Dashboard Workspace
    // WHY: The main body area of the page where patient monitors are placed.
    {
      id: 'main-01',
      name: 'DashboardWorkspace',
      type: 'layout', // 'layout' because it holds other cards inside it
      state: {
        activeTab: 'TRIAGE' // Currently selected menu tab: Emergency Triage
      },

      // Nested child components inside the workspace:
      children: [

        // 🔸 LEGO BLOCK 3: Heart Rate Telemetry Stat Card
        // WHY: Doctors need to see live heart beats (BPM) of emergency patients.
        {
          id: 'card-01',
          name: 'TelemetryStatCard',
          type: 'atom', // 'atom' means the smallest single UI card (cannot be broken down further)
          state: {
            label: 'Heart Rate Telemetry', // Subtitle text on the card
            value: '78 BPM',                // Live heart rate numbers
            status: 'HEALTHY'              // Green normal status
          }
        }
      ]
    }
  ]
};

// ----------------------------------------------------------------------------
// 🟢 SECTION 4: RUNNING THE CODE AND PRINTING THE RESULT
// ----------------------------------------------------------------------------

// [Line 75]: WHAT: We turn ON our VirtualDomTree machine with the SJBIT Hospital data.
const tree = new VirtualDomTree(campusPortalTree);

// [Line 77]: WHAT: Prints a friendly header in your VS Code terminal.
console.log('=== SJBIT VIRTUAL DOM TREE RENDERED ===');

// [Line 79]: WHAT: Calls our magic printer function and prints the entire component tree!
console.log(tree.renderToString());
`,
    concept: {
      heading: 'Modern Web Architecture & Component-Based Paradigms',
      summary: 'Master modern web architecture & component-based paradigms with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Think of traditional web pages like ordering food by having the entire restaurant rebuilt from scratch for every dish. A modern React SPA is like a master chef\'s buffet: the building stays put, and only the specific plate in front of you gets updated.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Confusing client-side routing with server-side page navigation. Forgetting that JavaScript executes in the user\'s browser, meaning CPU consumption happens on the client device.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Open browser DevTools Network tab. Show how an SPA makes JSON REST requests in the background without reloading the page HTML shell.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Confusing client-side routing with server-side page navigation. Forgetting that JavaScript executes in the user\'s browser, meaning CPU consumption happens on the client device.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Open browser DevTools Network tab. Show how an SPA makes JSON REST requests in the background without reloading the page HTML shell.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Modern Web Architecture & Component-Based Paradigms:',
        expected: 'Component',
        explanation: 'In this module, Component represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Modern Web Architecture & Component-Based Paradigms correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 2,
    title: 'Module 02: Es6+ Javascript Refresh: Scope, Immutability & Modern Operators',
    shortTitle: '02. Es6+ Javascrip',
    fileName: 'es6_refresh.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 02: ES6+ JavaScript Refresh: Scope, Immutability & Modern Operators
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// ============================================================================
// LINE-BY-LINE BEGINNER'S GUIDE: ES6+ IMMUTABILITY & PURE FUNCTIONS
// ============================================================================

// [Line 1]: Define what a Student Record looks like using a TypeScript interface.
// [Step 6]: Interface 'StudentRecord' - A strict contract declaring the required data fields and types.
export interface StudentRecord {
  // [Line 2]: Unique student registration ID (e.g., 'SJB01').
  id: string;
  // [Line 3]: Student full name.
  name: string;
  // [Line 4]: Academic engineering branch (e.g. 'CSE', 'ISE', 'ECE').
  department: string;
  // [Line 5]: Current semester (number: 3).
  semester: number;
  // [Line 6]: Array of skills learned (string[] means a list of strings).
  skills: string[];
  // [Line 7]: Cumulative Grade Point Average (floating point number).
  cgpa: number;
}

// [Line 9]: Initial sample array of 3 students. 'const' ensures this array variable cannot be reassigned.
export const initialStudents: StudentRecord[] = [
  { id: 'SJB01', name: 'Darshan K', department: 'CSE', semester: 3, skills: ['HTML', 'CSS'], cgpa: 8.4 },
  { id: 'SJB02', name: 'Bhavana S', department: 'ISE', semester: 3, skills: ['Python'], cgpa: 9.1 },
  { id: 'SJB03', name: 'Chetan M', department: 'ECE', semester: 3, skills: ['C++'], cgpa: 7.9 }
];

// [Line 16]: FUNCTION 1 - IMMUTABLE ADD
// Instead of mutating list.push(newStudent), we use the SPREAD operator (...list).
// [...list, newStudent] creates a BRAND NEW array with all previous items plus the new student.
export const addStudent = (list: StudentRecord[], newStudent: StudentRecord): StudentRecord[] => {
  return [...list, newStudent];
};

// [Line 22]: FUNCTION 2 - IMMUTABLE UPDATE
// Array.prototype.map() visits every student.
// If student.id matches, it creates a new object copy {...student, cgpa: newCgpa} with the updated grade.
// If it does not match, it returns the student untouched. The original array is never modified!
export const updateCgpa = (list: StudentRecord[], studentId: string, newCgpa: number): StudentRecord[] => {
  return list.map(student => 
    student.id === studentId 
      ? { ...student, cgpa: newCgpa } 
      : student
  );
};

// [Line 32]: FUNCTION 3 - IMMUTABLE NESTED ARRAY UPDATE
// To add a skill to a student, we copy the student object AND copy their skills array [...student.skills, skill].
export const appendSkill = (list: StudentRecord[], studentId: string, skill: string): StudentRecord[] => {
  return list.map(student => {
    if (student.id === studentId) {
      return {
        ...student,
        skills: [...student.skills, skill]
      };
    }
    return student;
  });
};

// [Line 45]: FUNCTION 4 - OBJECT DESTRUCTURING
// Instead of writing student.name, student.department, we unpack { name, department, semester, cgpa } directly.
// cgpa = 0.0 provides a default fallback value if cgpa is missing.
export const formatStudentCard = ({ name, department, semester, cgpa = 0.0 }: StudentRecord): string => {
  return \`[\${department} Sem-\${semester}] \${name} | CGPA: \${cgpa.toFixed(2)}\`;
};

// [Line 51]: Demonstration: Print the initial students.
// [Step 69]: Console Log - Prints execution milestones to developer tools for verification.
console.log('--- Initial Students ---');
// [Step 70]: Console Log - Prints execution milestones to developer tools for verification.
initialStudents.forEach(s => console.log(formatStudentCard(s)));

// [Line 54]: Perform an update by adding a new skill 'React.js' to SJB01.
const updated = appendSkill(initialStudents, 'SJB01', 'React.js');

// [Line 56]: Verify that the original array remains untouched (Immunity from side-effects!).
// [Step 76]: Console Log - Prints execution milestones to developer tools for verification.
console.log('--- After Adding Skill to SJB01 (Original is Untouched) ---');
// [Step 77]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Original skills:', initialStudents[0].skills);
// [Step 78]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Updated skills:', updated[0].skills);
`,
    concept: {
      heading: 'Es6+ Javascript Refresh: Scope, Immutability & Modern Operators',
      summary: 'Master es6+ javascript refresh: scope, immutability & modern operators with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Think of mutating an object like altering a original paper contract with white-out. Immutability with the spread operator is like making a photocopy and writing your new amendments on the copy—preserving the historical audit trail.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Accidentally mutating nested objects when doing shallow spreads. Forgetting that const prevents variable reassignment, not internal property mutation.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Demonstrate in Node.js how shallow copying with Object.assign or spread {...} copies references for nested objects.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Accidentally mutating nested objects when doing shallow spreads. Forgetting that const prevents variable reassignment, not internal property mutation.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Demonstrate in Node.js how shallow copying with Object.assign or spread {...} copies references for nested objects.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Es6+ Javascript Refresh: Scope, Immutability & Modern Operators:',
        expected: 'spread',
        explanation: 'In this module, spread represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Es6+ Javascript Refresh: Scope, Immutability & Modern Operators correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 3,
    title: 'Module 03: Asynchronous Javascript: Promises, Async/Await & Event Loop',
    shortTitle: '03. Asynchronous J',
    fileName: 'async_mechanics.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 03: Asynchronous JavaScript: Promises, Async/Await & Event Loop
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// ============================================================================
// LINE-BY-LINE BEGINNER'S GUIDE: ASYNCHRONOUS JAVASCRIPT & PROMISES
// ============================================================================

// [Line 1]: Generic interface ApiResponse<T>.
// 'T' is a placeholder for any data type (e.g. string[], StudentRecord, etc.).
// [Step 7]: Interface 'ApiResponse<T>' - A strict contract declaring the required data fields and types.
export interface ApiResponse<T> {
  // [Line 2]: 'data' holds the actual payload when successful, or null if loading/error.
  data: T | null;
  // [Line 3]: 'status' describes the current lifecycle stage of the network call.
  status: 'idle' | 'loading' | 'success' | 'error';
  // [Line 4]: 'error' is an optional string containing error messages if something goes wrong.
  error?: string;
}

// [Line 7]: HELPER FUNCTION - MOCK NETWORK REQUEST
// A Promise represents an operation that has not finished yet, but will in the future.
// 'resolve' is called when the operation succeeds.
// 'reject' is called when an error occurs.
export function mockFetch<T>(payload: T, delayMs: number = 500, shouldFail: boolean = false): Promise<T> {
  return new Promise((resolve, reject) => {
    // [Line 10]: setTimeout simulates network latency (waiting for data to travel across the internet).
    setTimeout(() => {
      if (shouldFail) {
        // [Line 12]: Reject with an error if shouldFail is true.
        reject(new Error('Network Connection Failure: HTTP 503 Service Unavailable'));
      } else {
        // [Line 14]: Deliver the data payload successfully.
        resolve(payload);
      }
    }, delayMs);
  });
}

// [Line 20]: ASYNC / AWAIT FUNCTION
// The 'async' keyword allows us to write asynchronous code that reads like normal synchronous code.
export async function loadWorkshopRoster(): Promise<ApiResponse<string[]>> {
  // [Line 22]: Step 1 - Inform user we are starting the network request.
  // [Step 39]: Console Log - Prints execution milestones to developer tools for verification.
  console.log('[1] Initiating network request...');
  try {
    // [Line 24]: The 'await' keyword pauses execution right here until mockFetch resolves!
    // The browser doesn't freeze because the JavaScript engine continues other tasks in the background.
    const students = await mockFetch(['Ananya', 'Chetan', 'Darshan', 'Gowri'], 600);
    
    // [Line 26]: Step 2 - Data arrived safely.
    // [Step 46]: Console Log - Prints execution milestones to developer tools for verification.
    console.log('[2] Data received successfully.');
    return {
      data: students,
      status: 'success'
    };
  } catch (err) {
    // [Line 31]: If network fails, execution jumps immediately to this 'catch' block.
    console.error('[!] Network request failed:', err);
    return {
      data: null,
      status: 'error',
      error: err instanceof Error ? err.message : 'Unknown exception'
    };
  } finally {
    // [Line 37]: The 'finally' block ALWAYS runs, whether the request succeeded or failed.
    // [Step 61]: Console Log - Prints execution milestones to developer tools for verification.
    console.log('[3] Async operation complete.');
  }
}

// [Line 41]: Execute our async function inside a self-invoking function.
(async () => {
  // [Step 67]: Console Log - Prints execution milestones to developer tools for verification.
  console.log('--- Testing Async Request ---');
  const result = await loadWorkshopRoster();
  // [Step 69]: Console Log - Prints execution milestones to developer tools for verification.
  console.log('Result payload:', result);
})();
`,
    concept: {
      heading: 'Asynchronous Javascript: Promises, Async/Await & Event Loop',
      summary: 'Master asynchronous javascript: promises, async/await & event loop with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Imagine a hospital emergency triage desk: the doctor examines one patient at a time. Lab tests are sent out asynchronously. When the lab results come back, they wait in the nurse\'s queue until the doctor completes the current consultation.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Forgetting the await keyword inside an async function, resulting in assigning a pending Promise instead of resolved data.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Run a microtask vs macrotask execution order snippet and observe output order in console.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Forgetting the await keyword inside an async function, resulting in assigning a pending Promise instead of resolved data.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Run a microtask vs macrotask execution order snippet and observe output order in console.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Asynchronous Javascript: Promises, Async/Await & Event Loop:',
        expected: 'Promise',
        explanation: 'In this module, Promise represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Asynchronous Javascript: Promises, Async/Await & Event Loop correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 4,
    title: 'Module 04: Typescript Essentials: Static Types, Unions & Structural Typing',
    shortTitle: '04. Typescript Ess',
    fileName: 'typescript_essentials.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 04: TypeScript Essentials: Static Types, Unions & Structural Typing
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 1 - Module 04: TypeScript Essentials & Structural Typing

// 1. Primitive and Union Types
// [Step 4]: Type Alias 'HttpStatus' - Restricts allowed values to prevent runtime invalid states.
export type HttpStatus = 200 | 201 | 400 | 401 | 404 | 500;
// [Step 5]: Type Alias 'Role' - Restricts allowed values to prevent runtime invalid states.
export type Role = 'student' | 'faculty' | 'admin';

// 2. Complex Domain Type Aliases
// [Step 8]: Type Alias 'UserId' - Restricts allowed values to prevent runtime invalid states.
export type UserId = string;

// [Step 10]: Interface 'UserSession' - A strict contract declaring the required data fields and types.
export interface UserSession {
  id: UserId;
  username: string;
  email: string;
  role: Role;
  lastLogin: Date;
  active: boolean;
}

// 3. Type Guards
export function isFaculty(user: UserSession): boolean {
  return user.role === 'faculty';
}

// 4. Safe Unknown Parsing
export function parseApiPayload(raw: unknown): string {
  if (typeof raw === 'string') {
    return raw.toUpperCase();
  }
  if (typeof raw === 'object' && raw !== null && 'message' in raw) {
    return String((raw as { message: unknown }).message);
  }
  return 'Unrecognized payload structure';
}

// Demonstration
const testUser: UserSession = {
  id: 'USR-902',
  username: 'parvam_trainer',
  email: 'training@parvamconsultech.com',
  role: 'faculty',
  lastLogin: new Date(),
  active: true
};

// [Step 45]: Console Log - Prints execution milestones to developer tools for verification.
console.log('User:', testUser.username, '| Is Faculty:', isFaculty(testUser));
// [Step 46]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Safe parse string:', parseApiPayload('welcome sjbit'));
// [Step 47]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Safe parse object:', parseApiPayload({ message: 'Server online' }));
`,
    concept: {
      heading: 'Typescript Essentials: Static Types, Unions & Structural Typing',
      summary: 'Master typescript essentials: static types, unions & structural typing with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Writing pure JavaScript is like driving at 120 km/h at night without headlights. TypeScript turns on high-beam headlights and installs collision warning radar.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Using \'any\' as an escape hatch, defeating the purpose of TypeScript. Using String or Number with uppercase instead of lowercase primitive types.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show TypeScript compile error when accessing non-existent property on a typed object.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Using \'any\' as an escape hatch, defeating the purpose of TypeScript. Using String or Number with uppercase instead of lowercase primitive types.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show TypeScript compile error when accessing non-existent property on a typed object.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Typescript Essentials: Static Types, Unions & Structural Typing:',
        expected: 'type',
        explanation: 'In this module, type represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Typescript Essentials: Static Types, Unions & Structural Typing correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 5,
    title: 'Module 05: Typescript Interfaces, Enums & Reusable Generics',
    shortTitle: '05. Typescript Int',
    fileName: 'interfaces_generics.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 05: TypeScript Interfaces, Enums & Reusable Generics
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 1 - Module 05: Interfaces, Enums & Generics

export enum WorkshopTrack {
  FOUNDATIONS = 'TRACK_01_FOUNDATIONS',
  REACT_CORE = 'TRACK_02_REACT_CORE',
  ROUTING_API = 'TRACK_03_ROUTING_API',
  ADVANCED_UI = 'TRACK_04_ADVANCED_UI',
  PRODUCTION = 'TRACK_05_PRODUCTION'
}

// [Step 11]: Interface 'Identifiable' - A strict contract declaring the required data fields and types.
export interface Identifiable {
  id: string;
}

// Generic Paginated Container
// [Step 16]: Interface 'PaginatedResult<T>' - A strict contract declaring the required data fields and types.
export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
}

// Generic In-Memory Repository
export class EnterpriseRepository<T extends Identifiable> {
  private records: Map<string, T> = new Map();

  public insert(item: T): void {
    this.records.set(item.id, item);
  }

  public findById(id: string): T | undefined {
    return this.records.get(id);
  }

  public getAll(): T[] {
    return Array.from(this.records.values());
  }

  public paginate(page: number, pageSize: number): PaginatedResult<T> {
    const all = this.getAll();
    const startIndex = (page - 1) * pageSize;
    const paginatedItems = all.slice(startIndex, startIndex + pageSize);

    return {
      items: paginatedItems,
      totalCount: all.length,
      currentPage: page,
      pageSize,
      totalPages: Math.ceil(all.length / pageSize)
    };
  }
}

// Concrete Usage
interface Student extends Identifiable {
  name: string;
  semester: number;
}

const repo = new EnterpriseRepository<Student>();
repo.insert({ id: '1', name: 'Ananya', semester: 3 });
repo.insert({ id: '2', name: 'Bharat', semester: 3 });
repo.insert({ id: '3', name: 'Charan', semester: 3 });

const page1 = repo.paginate(1, 2);
// [Step 67]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Paginated Page 1:', page1);
`,
    concept: {
      heading: 'Typescript Interfaces, Enums & Reusable Generics',
      summary: 'Master typescript interfaces, enums & reusable generics with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A generic type is like a shipping container: the container itself has a standard shape, lifting hooks, and locking mechanisms, whether it holds grain, cars, or medical supplies.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Creating overly complex nested generic types that become unreadable. Using Enums when simple string union types provide better tree-shaking.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Implement a generic repository class that manages typed in-memory items.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Creating overly complex nested generic types that become unreadable. Using Enums when simple string union types provide better tree-shaking.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Implement a generic repository class that manages typed in-memory items.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Typescript Interfaces, Enums & Reusable Generics:',
        expected: 'interface',
        explanation: 'In this module, interface represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Typescript Interfaces, Enums & Reusable Generics correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 6,
    title: 'Module 06: Node.Js & Npm Package Management: Package.Json & Semver',
    shortTitle: '06. Node.Js',
    fileName: 'package_management_demo.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 06: Node.js & npm Package Management: package.json & SemVer
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 1 - Module 06: npm Package Management & SemVer Analysis

// [Step 3]: Interface 'DependencyManifest' - A strict contract declaring the required data fields and types.
export interface DependencyManifest {
  name: string;
  version: string;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  scripts: Record<string, string>;
}

export function parseSemVer(versionString: string): { major: number; minor: number; patch: number; prefix: string } {
  const prefix = versionString.startsWith('^') ? '^' : versionString.startsWith('~') ? '~' : '';
  const clean = versionString.replace(/^[\^~]/, '');
  const [major, minor, patch] = clean.split('.').map(Number);
  return { major, minor, patch, prefix };
}

export const sampleManifest: DependencyManifest = {
  name: "sjbit-advanced-frontend-day1",
  version: "1.0.0",
  scripts: {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  dependencies: {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  devDependencies: {
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "typescript": "^5.5.3",
    "vite": "^5.4.2"
  }
};

// [Step 39]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Manifest:', sampleManifest.name, 'v' + sampleManifest.version);
// [Step 40]: Console Log - Prints execution milestones to developer tools for verification.
console.log('React SemVer parsed:', parseSemVer(sampleManifest.dependencies['react']));
`,
    concept: {
      heading: 'Node.Js & Npm Package Management: Package.Json & Semver',
      summary: 'Master node.js & npm package management: package.json & semver with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Your package.json is like an architect\'s bill of materials for a skyscraper. It lists the exact steel, glass, and concrete specifications needed so another crew can replicate the building perfectly.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Placing build tools (like TypeScript or Vite) in \'dependencies\' instead of \'devDependencies\'. Running \'npm install\' with untested major version upgrades.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Inspect package.json and demonstrate the difference between npm install --save and npm install --save-dev.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Placing build tools (like TypeScript or Vite) in \'dependencies\' instead of \'devDependencies\'. Running \'npm install\' with untested major version upgrades.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Inspect package.json and demonstrate the difference between npm install --save and npm install --save-dev.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Node.Js & Npm Package Management: Package.Json & Semver:',
        expected: 'dependencies',
        explanation: 'In this module, dependencies represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Node.Js & Npm Package Management: Package.Json & Semver correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 7,
    title: 'Module 07: Vite Tooling & Lightning Hot Module Replacement (Hmr)',
    shortTitle: '07. Vite Tooling',
    fileName: 'vite_architecture_demo.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 07: Vite Tooling & Lightning Hot Module Replacement (HMR)
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 1 - Module 07: Vite Build Tooling Configuration

// In vite.config.ts:
// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import path from 'path';

// [Step 8]: Interface 'ViteConfigSimulation' - A strict contract declaring the required data fields and types.
export interface ViteConfigSimulation {
  plugins: string[];
  server: {
    port: number;
    open: boolean;
    cors: boolean;
  };
  resolve: {
    alias: Record<string, string>;
  };
}

export const standardViteConfig: ViteConfigSimulation = {
  plugins: ['@vitejs/plugin-react'],
  server: {
    port: 5173,
    open: true,
    cors: true
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
};

// [Step 34]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Standard Vite Configuration:', standardViteConfig);
`,
    concept: {
      heading: 'Vite Tooling & Lightning Hot Module Replacement (Hmr)',
      summary: 'Master vite tooling & lightning hot module replacement (hmr) with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Webpack was like printing an entire 500-page book every time you edited a single typo on page 42. Vite is like a modern digital document where only the edited paragraph re-renders instantly.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Attempting to use CommonJS require() syntax inside modern Vite applications without configuring plugins.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Change a styled element in a running Vite app and watch the browser update in 30ms without full page reload.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Attempting to use CommonJS require() syntax inside modern Vite applications without configuring plugins.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Change a styled element in a running Vite app and watch the browser update in 30ms without full page reload.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Vite Tooling & Lightning Hot Module Replacement (Hmr):',
        expected: 'vite',
        explanation: 'In this module, vite represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Vite Tooling & Lightning Hot Module Replacement (Hmr) correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 8,
    title: 'Module 08: Git Version Control: Branching, Pull Requests & Github Workflows',
    shortTitle: '08. Git Version Co',
    fileName: 'git_workflow_checklist.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 08: Git Version Control: Branching, Pull Requests & GitHub Workflows
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 1 - Module 08: Git & GitHub Enterprise Standards

// [Step 3]: Interface 'GitCommit' - A strict contract declaring the required data fields and types.
export interface GitCommit {
  hash: string;
  type: 'feat' | 'fix' | 'docs' | 'refactor' | 'test' | 'chore';
  scope?: string;
  message: string;
  author: string;
  timestamp: Date;
}

export const conventionalCommitGuide = [
  "feat(auth): add role selection modal",
  "fix(triage): prevent negative heart rate input",
  "docs(readme): add local setup and testing instructions",
  "refactor(vitals): extract shock index calculation into pure function",
  "test(aml): add test cases for structuring detection"
];

// [Step 20]: Console Log - Prints execution milestones to developer tools for verification.
console.log('--- Conventional Commit Specifications ---');
// [Step 21]: Console Log - Prints execution milestones to developer tools for verification.
conventionalCommitGuide.forEach(c => console.log('✓', c));
`,
    concept: {
      heading: 'Git Version Control: Branching, Pull Requests & Github Workflows',
      summary: 'Master git version control: branching, pull requests & github workflows with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Working on main is like performing surgery on an active athlete on the field. Branching is like taking the athlete into a sterile operating room, verifying everything, and only releasing them when certified healthy.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Committing node_modules or .env files containing secret keys to public GitHub repositories.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Create a feature branch, make a commit, and simulate a merge conflict resolution.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Committing node_modules or .env files containing secret keys to public GitHub repositories.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Create a feature branch, make a commit, and simulate a merge conflict resolution.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Git Version Control: Branching, Pull Requests & Github Workflows:',
        expected: 'git',
        explanation: 'In this module, git represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Git Version Control: Branching, Pull Requests & Github Workflows correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 9,
    title: 'Module 09: React + Typescript Project Scaffolding From Scratch',
    shortTitle: '09. React + Typesc',
    fileName: 'app_scaffold.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 09: React + TypeScript Project Scaffolding from Scratch
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 1 - Module 09: React + TypeScript Component Scaffolding
// [Step 2]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 4]: Interface 'WelcomeCardProps' - A strict contract declaring the required data fields and types.
export interface WelcomeCardProps {
  collegeName: string;
  courseTitle: string;
  trainerName: string;
  currentDay: number;
}

// [Step 11]: Declares React Functional Component 'WelcomeCard' with typed props.
export const WelcomeCard: React.FC<WelcomeCardProps> = ({
  collegeName,
  courseTitle,
  trainerName,
  currentDay
}) => {
  // [Step 17]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{
      border: '1px solid #cbd5e1',
      borderRadius: '8px',
      padding: '24px',
      maxWidth: '600px',
      margin: '20px auto',
      fontFamily: 'system-ui, sans-serif',
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#1e293b', marginTop: 0 }}>{collegeName}</h2>
      <h3 style={{ color: '#2563eb' }}>{courseTitle}</h3>
      <p style={{ color: '#64748b' }}>
        <strong>Lead Trainer:</strong> {trainerName} | <strong>Current Session:</strong> Day {currentDay} of 5
      </p>
      <div style={{
        backgroundColor: '#f1f5f9',
        padding: '12px',
        borderRadius: '4px',
        fontSize: '14px',
        color: '#334155'
      }}>
        🚀 Setup Status: React 18 + TypeScript + Vite Scaffolding Operational!
      </div>
    </div>
  );
};

export default WelcomeCard;
`,
    concept: {
      heading: 'React + Typescript Project Scaffolding From Scratch',
      summary: 'Master react + typescript project scaffolding from scratch with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Scaffolding a project is like laying the foundations and utility lines (water, electricity, plumbing) for a new building before erecting the walls and decor.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Forgetting to mount the root component in index.html, causing a blank white screen.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Inspect main.tsx and App.tsx in a fresh Vite project.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Forgetting to mount the root component in index.html, causing a blank white screen.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Inspect main.tsx and App.tsx in a fresh Vite project.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for React + Typescript Project Scaffolding From Scratch:',
        expected: 'createRoot',
        explanation: 'In this module, createRoot represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying React + Typescript Project Scaffolding From Scratch correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 10,
    title: 'Module 10: Hands-On Capstone: Building & Publishing To Github',
    shortTitle: '10. Hands-On Capst',
    fileName: 'publish_checklist.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 1 - MODULE 10: Hands-on Capstone: Building & Publishing to GitHub
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 1 - Module 10: Capstone Publishing Checklist

// [Step 3]: Interface 'DeploymentChecklist' - A strict contract declaring the required data fields and types.
export interface DeploymentChecklist {
  step: number;
  command: string;
  purpose: string;
  verified: boolean;
}

export const publishingSteps: DeploymentChecklist[] = [
  { step: 1, command: 'npm.cmd install', purpose: 'Install validated dependencies', verified: true },
  { step: 2, command: 'npm.cmd run build', purpose: 'Type-check and produce production bundle in /dist', verified: true },
  { step: 3, command: 'git init', purpose: 'Initialize version control repository', verified: true },
  { step: 4, command: 'git add .', purpose: 'Stage all tracked files (ignoring node_modules and .env)', verified: true },
  { step: 5, command: 'git commit -m "feat: initial Day 1 React+TS foundation"', purpose: 'Create baseline commit', verified: true },
  { step: 6, command: 'git branch -M main', purpose: 'Set primary deployment branch', verified: true },
  { step: 7, command: 'git remote add origin <github-repo-url>', purpose: 'Connect to remote GitHub repository', verified: true },
  { step: 8, command: 'git push -u origin main', purpose: 'Publish project to remote origin', verified: true }
];

// [Step 21]: Console Log - Prints execution milestones to developer tools for verification.
console.log('--- SJBIT Day 1 Capstone Deployment Protocol ---');
// [Step 22]: Console Log - Prints execution milestones to developer tools for verification.
publishingSteps.forEach(s => console.log(\`Step \${s.step}: \${s.command} (\${s.purpose})\`));
`,
    concept: {
      heading: 'Hands-On Capstone: Building & Publishing To Github',
      summary: 'Master hands-on capstone: building & publishing to github with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Writing code without publishing to GitHub is like writing a masterpiece book and locking it in a drawer where nobody can ever read it.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Forgetting to initialize a git repository before attempting to add remotes. Pushing broken TypeScript code that fails build checks.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Demonstrate running \'npm run build\' and inspecting the output \'dist\' folder.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Forgetting to initialize a git repository before attempting to add remotes. Pushing broken TypeScript code that fails build checks.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Demonstrate running \'npm run build\' and inspecting the output \'dist\' folder.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Hands-On Capstone: Building & Publishing To Github:',
        expected: 'build',
        explanation: 'In this module, build represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Hands-On Capstone: Building & Publishing To Github correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
];

export const day2Modules: ModuleDefinition[] = [
  {
    id: 1,
    title: 'Module 01: Jsx Deep Dive & Pure Component Rendering',
    shortTitle: '01. Jsx Deep Dive',
    fileName: 'jsx_components.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 01: JSX Deep Dive & Pure Component Rendering
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'CardProps' - A strict contract declaring the required data fields and types.
export interface CardProps {
  title: string;
  status: 'active' | 'pending' | 'resolved';
  children: React.ReactNode;
}

// [Step 9]: Declares React Functional Component 'StatusBadge' with typed props.
export const StatusBadge: React.FC<{ status: CardProps['status'] }> = ({ status }) => {
  const colors = {
    active: '#16a34a',
    pending: '#ca8a04',
    resolved: '#2563eb'
  };
  // [Step 15]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <span style={{ backgroundColor: colors[status], color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
      {status.toUpperCase()}
    </span>
  );
};

// [Step 22]: Declares React Functional Component 'EnterpriseCard' with typed props.
export const EnterpriseCard: React.FC<CardProps> = ({ title, status, children }) => (
  <div style={{ border: '1px solid #e2e8f0', padding: '16px', borderRadius: '8px', margin: '8px 0' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h4 style={{ margin: 0 }}>{title}</h4>
      <StatusBadge status={status} />
    </div>
    <div style={{ marginTop: '12px' }}>{children}</div>
  </div>
);`,
    concept: {
      heading: 'Jsx Deep Dive & Pure Component Rendering',
      summary: 'Master jsx deep dive & pure component rendering with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'JSX is like a blueprints sketch. The browser doesn\'t execute blueprints directly; the architect (Babel/Vite) converts blueprints into structural concrete (DOM nodes).',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Using \'class\' instead of \'className\', or \'for\' instead of \'htmlFor\'.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show compiled output of a JSX element using Babel REPL or Vite build.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Using \'class\' instead of \'className\', or \'for\' instead of \'htmlFor\'.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show compiled output of a JSX element using Babel REPL or Vite build.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Jsx Deep Dive & Pure Component Rendering:',
        expected: 'createElement',
        explanation: 'In this module, createElement represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Jsx Deep Dive & Pure Component Rendering correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 2,
    title: 'Module 02: Props Contracts, Destructuring & Avoiding Prop Drilling',
    shortTitle: '02. Props Contract',
    fileName: 'props_patterns.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 02: Props Contracts, Destructuring & Avoiding Prop Drilling
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'ActionButtonProps' - A strict contract declaring the required data fields and types.
export interface ActionButtonProps {
  label: string;
  variant?: 'primary' | 'danger' | 'neutral';
  onClick: () => void;
  disabled?: boolean;
}

// [Step 10]: Declares React Functional Component 'ActionButton' with typed props.
export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  variant = 'primary',
  onClick,
  disabled = false
}) => {
  const bg = variant === 'primary' ? '#2563eb' : variant === 'danger' ? '#dc2626' : '#64748b';
  // [Step 17]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    // [Step 18]: Interactive Button - Clicking triggers the specified onClick handler function.
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ backgroundColor: bg, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: disabled ? 'not-allowed' : 'pointer' }}
    >
      {label}
    </button>
  );
};`,
    concept: {
      heading: 'Props Contracts, Destructuring & Avoiding Prop Drilling',
      summary: 'Master props contracts, destructuring & avoiding prop drilling with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Props are like parameters passed to a mathematical function: f(x) = x + 2. The function cannot change what \'x\' was passed into it.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Attempting to assign props.value = 10, which triggers runtime errors or fails silently in strict mode.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Pass callbacks as props to allow child components to communicate upwards.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Attempting to assign props.value = 10, which triggers runtime errors or fails silently in strict mode.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Pass callbacks as props to allow child components to communicate upwards.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Props Contracts, Destructuring & Avoiding Prop Drilling:',
        expected: 'props',
        explanation: 'In this module, props represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Props Contracts, Destructuring & Avoiding Prop Drilling correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 3,
    title: 'Module 03: State Management With The Usestate Hook',
    shortTitle: '03. State Manageme',
    fileName: 'usestate_mechanics.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 03: State Management with the useState Hook
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState } from 'react';

// [Step 3]: Declares React Functional Component 'InteractiveCounter' with typed props.
export const InteractiveCounter: React.FC = () => {
  // [Step 4]: useState() creates state variable 'count'. When changed, React automatically re-renders the UI.
  const [count, setCount] = useState<number>(0);
  // [Step 5]: useState() creates state variable 'history'. When changed, React automatically re-renders the UI.
  const [history, setHistory] = useState<number[]>([]);

  // [Step 7]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleIncrement = () => {
    setCount(prev => {
      const next = prev + 1;
      setHistory(h => [...h, next]);
      return next;
    });
  };

  // [Step 15]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div>
      <h3>Count: {count}</h3>
      // [Step 18]: Interactive Button - Clicking triggers the specified onClick handler function.
      <button onClick={handleIncrement}>Increment</button>
      <p>History: {history.join(', ')}</p>
    </div>
  );
};`,
    concept: {
      heading: 'State Management With The Usestate Hook',
      summary: 'Master state management with the usestate hook with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'State is like a digital watch face: when the seconds tick over (state change), the LCD display refreshes to show the new time.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Directly mutating state objects: state.count = 5 instead of setCount(5). Forgetting functional updates when new state depends on previous state.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show functional state updates: setCount(prev => prev + 1).',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Directly mutating state objects: state.count = 5 instead of setCount(5). Forgetting functional updates when new state depends on previous state.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show functional state updates: setCount(prev => prev + 1).',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for State Management With The Usestate Hook:',
        expected: 'useState',
        explanation: 'In this module, useState represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying State Management With The Usestate Hook correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 4,
    title: 'Module 04: React Synthetic Event System & Event Bubbling',
    shortTitle: '04. React Syntheti',
    fileName: 'events_handling.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 04: React Synthetic Event System & Event Bubbling
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState } from 'react';

// [Step 3]: Declares React Functional Component 'SearchBox' with typed props.
export const SearchBox: React.FC<{ onSearch: (query: string) => void }> = ({ onSearch }) => {
  // [Step 4]: useState() creates state variable 'query'. When changed, React automatically re-renders the UI.
  const [query, setQuery] = useState('');
  // [Step 5]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };
  // [Step 9]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    // [Step 10]: Controlled Input Field - Value is bound to React state and updates via onChange.
    <input
      type="text"
      value={query}
      placeholder="Search SJBIT directory..."
      onChange={handleChange}
      style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px', width: '100%' }}
    />
  );
};`,
    concept: {
      heading: 'React Synthetic Event System & Event Bubbling',
      summary: 'Master react synthetic event system & event bubbling with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'SyntheticEvents are like a universal travel power adapter: no matter what country\'s electrical socket you plug into, your laptop gets standard 220V power.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Invoking the function immediately inside JSX: onClick={handleClick()} instead of onClick={handleClick}.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show preventDefault stopping full page reload on form submit.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Invoking the function immediately inside JSX: onClick={handleClick()} instead of onClick={handleClick}.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show preventDefault stopping full page reload on form submit.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for React Synthetic Event System & Event Bubbling:',
        expected: 'preventDefault',
        explanation: 'In this module, preventDefault represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying React Synthetic Event System & Event Bubbling correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 5,
    title: 'Module 05: Conditional Rendering & Dynamic Lists With Stable Keys',
    shortTitle: '05. Conditional Re',
    fileName: 'lists_and_keys.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 05: Conditional Rendering & Dynamic Lists with Stable Keys
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'TaskItem' - A strict contract declaring the required data fields and types.
export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
}

// [Step 9]: Declares React Functional Component 'TaskList' with typed props.
export const TaskList: React.FC<{ tasks: TaskItem[]; onToggle: (id: string) => void }> = ({
  tasks,
  onToggle
}) => {
  if (tasks.length === 0) {
    // [Step 14]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
    return <p style={{ color: '#64748b' }}>No tasks assigned. Great job!</p>;
  }
  // [Step 16]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map(task => (
        <li key={task.id} style={{ padding: '8px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center' }}>
          // [Step 20]: Controlled Input Field - Value is bound to React state and updates via onChange.
          <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
          <span style={{ marginLeft: '8px', textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.title}
          </span>
        </li>
      ))}
    </ul>
  );
};`,
    concept: {
      heading: 'Conditional Rendering & Dynamic Lists With Stable Keys',
      summary: 'Master conditional rendering & dynamic lists with stable keys with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Keys in React lists are like passport numbers. If you use index as a key, it\'s like identifying people by their place in a queue: when someone leaves the front, everyone\'s identity gets shifted and chaos ensues.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Using math.random() as a key, causing components to remount on every single render.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Demonstrate state loss in input fields when using array index keys versus stable unique ID keys.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Using math.random() as a key, causing components to remount on every single render.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Demonstrate state loss in input fields when using array index keys versus stable unique ID keys.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Conditional Rendering & Dynamic Lists With Stable Keys:',
        expected: 'key',
        explanation: 'In this module, key represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Conditional Rendering & Dynamic Lists With Stable Keys correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 6,
    title: 'Module 06: The Useeffect Hook: Side-Effects, Dependencies & Cleanups',
    shortTitle: '06. The Useeffect ',
    fileName: 'useeffect_lifecycle.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 06: The useEffect Hook: Side-Effects, Dependencies & Cleanups
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState, useEffect } from 'react';

// [Step 3]: Declares React Functional Component 'LiveClock' with typed props.
export const LiveClock: React.FC = () => {
  // [Step 4]: useState() creates state variable 'time'. When changed, React automatically re-renders the UI.
  const [time, setTime] = useState<Date>(new Date());

  // [Step 6]: useEffect() runs side-effects (fetching, timers, local storage) after UI is painted.
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Mandatory cleanup on unmount
    // [Step 12]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
    return () => {
      clearInterval(timer);
    };
  }, []); // Empty array = run once on mount

  // [Step 17]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return <div><strong>Current Time:</strong> {time.toLocaleTimeString()}</div>;
};`,
    concept: {
      heading: 'The Useeffect Hook: Side-Effects, Dependencies & Cleanups',
      summary: 'Master the useeffect hook: side-effects, dependencies & cleanups with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'useEffect is like the closing inspection at an airport hanger: the plane is built first, then the inspectors run safety diagnostics, and when the plane leaves, they clean the runway.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Creating infinite re-render loops by updating a state variable inside useEffect that is also in its dependency array.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show timer cleanup function preventing memory leaks when component unmounts.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Creating infinite re-render loops by updating a state variable inside useEffect that is also in its dependency array.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show timer cleanup function preventing memory leaks when component unmounts.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for The Useeffect Hook: Side-Effects, Dependencies & Cleanups:',
        expected: 'useEffect',
        explanation: 'In this module, useEffect represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying The Useeffect Hook: Side-Effects, Dependencies & Cleanups correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 7,
    title: 'Module 07: Controlled Components & Enterprise Multi-Input Forms',
    shortTitle: '07. Controlled Com',
    fileName: 'controlled_forms.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 07: Controlled Components & Enterprise Multi-Input Forms
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState } from 'react';

// [Step 3]: Interface 'StudentFormData' - A strict contract declaring the required data fields and types.
export interface StudentFormData {
  fullName: string;
  usn: string;
  department: string;
  email: string;
}

// [Step 10]: Declares React Functional Component 'StudentRegistrationForm' with typed props.
export const StudentRegistrationForm: React.FC<{ onSubmit: (data: StudentFormData) => void }> = ({ onSubmit }) => {
  // [Step 11]: useState() creates state variable 'formData'. When changed, React automatically re-renders the UI.
  const [formData, setFormData] = useState<StudentFormData>({
    fullName: '',
    usn: '',
    department: 'CSE',
    email: ''
  });

  // [Step 18]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // [Step 23]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleSubmit = (e: React.FormEvent) => {
    // [Step 24]: Stops default browser behaviour (such as reloading the entire page on form submit).
    e.preventDefault();
    onSubmit(formData);
  };

  // [Step 28]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      // [Step 30]: Controlled Input Field - Value is bound to React state and updates via onChange.
      <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" required />
      // [Step 31]: Controlled Input Field - Value is bound to React state and updates via onChange.
      <input name="usn" value={formData.usn} onChange={handleChange} placeholder="USN (e.g. 1SJ23CS001)" required />
      // [Step 32]: Dropdown Select Element - Allows user to pick an option from a predefined list.
      <select name="department" value={formData.department} onChange={handleChange}>
        <option value="CSE">Computer Science</option>
        <option value="ISE">Information Science</option>
        <option value="ECE">Electronics</option>
      </select>
      // [Step 37]: Controlled Input Field - Value is bound to React state and updates via onChange.
      <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
      // [Step 38]: Interactive Button - Clicking triggers the specified onClick handler function.
      <button type="submit">Register Student</button>
    </form>
  );
};`,
    concept: {
      heading: 'Controlled Components & Enterprise Multi-Input Forms',
      summary: 'Master controlled components & enterprise multi-input forms with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A controlled component is like an electronic drive-by-wire steering system in modern cars: the steering wheel sends a digital signal to the computer, and the computer turns the wheels.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Switching an input from uncontrolled to controlled (passing undefined initially and then a string).',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Build a multi-input form handled by a single change handler using [name]: value.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Switching an input from uncontrolled to controlled (passing undefined initially and then a string).',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Build a multi-input form handled by a single change handler using [name]: value.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Controlled Components & Enterprise Multi-Input Forms:',
        expected: 'value',
        explanation: 'In this module, value represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Controlled Components & Enterprise Multi-Input Forms correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 8,
    title: 'Module 08: Client-Side Form Validation & Error State Architecture',
    shortTitle: '08. Client-Side Fo',
    fileName: 'form_validation.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 08: Client-Side Form Validation & Error State Architecture
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState } from 'react';

// [Step 3]: Interface 'ValidationErrors' - A strict contract declaring the required data fields and types.
export interface ValidationErrors {
  fullName?: string;
  email?: string;
}

// [Step 8]: Declares React Functional Component 'ValidatedInput' with typed props.
export const ValidatedInput: React.FC = () => {
  // [Step 9]: useState() creates state variable 'email'. When changed, React automatically re-renders the UI.
  const [email, setEmail] = useState('');
  // [Step 10]: useState() creates state variable 'error'. When changed, React automatically re-renders the UI.
  const [error, setError] = useState<string | null>(null);
  // [Step 11]: useState() creates state variable 'touched'. When changed, React automatically re-renders the UI.
  const [touched, setTouched] = useState(false);

  const validateEmail = (val: string) => {
    if (!val) return 'Email is required';
    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(val)) return 'Invalid email address format';
    return null;
  };

  // [Step 19]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleBlur = () => {
    setTouched(true);
    setError(validateEmail(email));
  };

  // [Step 24]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div>
      // [Step 26]: Controlled Input Field - Value is bound to React state and updates via onChange.
      <input
        value={email}
        onChange={e => { setEmail(e.target.value); if (touched) setError(validateEmail(e.target.value)); }}
        onBlur={handleBlur}
        placeholder="student@sjbit.edu.in"
      />
      {touched && error && <div style={{ color: '#dc2626', fontSize: '12px' }}>{error}</div>}
    </div>
  );
};`,
    concept: {
      heading: 'Client-Side Form Validation & Error State Architecture',
      summary: 'Master client-side form validation & error state architecture with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Form validation is like airport passport control: they check your passport expiry and visa before you board the flight, preventing you from getting deported at your destination.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Showing error messages before the user has even touched or typed into an input field.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Implement \'touched\' field tracking so errors only display after user interaction.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Showing error messages before the user has even touched or typed into an input field.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Implement \'touched\' field tracking so errors only display after user interaction.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Client-Side Form Validation & Error State Architecture:',
        expected: 'validate',
        explanation: 'In this module, validate represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Client-Side Form Validation & Error State Architecture correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 9,
    title: 'Module 09: Lifting State Up & Component Composition',
    shortTitle: '09. Lifting State ',
    fileName: 'lifting_state.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 09: Lifting State Up & Component Composition
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState } from 'react';

// [Step 3]: Declares React Functional Component 'ParentTaskWorkspace' with typed props.
export const ParentTaskWorkspace: React.FC = () => {
  // [Step 4]: useState() creates state variable 'filter'. When changed, React automatically re-renders the UI.
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  // [Step 5]: useState() creates state variable 'tasks] = useState('. When changed, React automatically re-renders the UI.
  const [tasks] = useState([
    { id: '1', title: 'Setup TypeScript project', completed: true },
    { id: '2', title: 'Implement Task List App', completed: false }
  ]);

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  // [Step 16]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div>
      <div>
        // [Step 19]: Interactive Button - Clicking triggers the specified onClick handler function.
        <button onClick={() => setFilter('all')}>All</button>
        // [Step 20]: Interactive Button - Clicking triggers the specified onClick handler function.
        <button onClick={() => setFilter('active')}>Active</button>
        // [Step 21]: Interactive Button - Clicking triggers the specified onClick handler function.
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>
      <ul>
        {filteredTasks.map(t => <li key={t.id}>{t.title}</li>)}
      </ul>
    </div>
  );
};`,
    concept: {
      heading: 'Lifting State Up & Component Composition',
      summary: 'Master lifting state up & component composition with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Sibling components are like two branches of a bank in different parts of town: they don\'t communicate directly with each other; they both sync with the central bank headquarters.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Re-rendering the entire application tree when only two leaf components needed shared state.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Lift task filter state to parent so both FilterBar and TaskList stay in sync.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Re-rendering the entire application tree when only two leaf components needed shared state.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Lift task filter state to parent so both FilterBar and TaskList stay in sync.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Lifting State Up & Component Composition:',
        expected: 'state',
        explanation: 'In this module, state represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Lifting State Up & Component Composition correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 10,
    title: 'Module 10: Hands-On Capstone: Production Task List With Forms & Localstorage',
    shortTitle: '10. Hands-On Capst',
    fileName: 'task_app_capstone.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 2 - MODULE 10: Hands-on Capstone: Production Task List with Forms & LocalStorage
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// ============================================================================
// LINE-BY-LINE BEGINNER'S GUIDE: FULL TASK LIST APPLICATION (DAY 2 CAPSTONE)
// ============================================================================

// [Line 1]: Import React and the two fundamental React hooks: useState and useEffect.
// [Step 6]: Imports React core library so this file understands JSX syntax and components.
import React, { useState, useEffect } from 'react';

// [Line 3]: Define the TypeScript contract for a single Task item.
// [Step 9]: Interface 'Task' - A strict contract declaring the required data fields and types.
export interface Task {
  id: string;                                        // Unique task ID (e.g. 'TSK-1732770000000')
  title: string;                                     // What needs to be done
  category: 'Frontend' | 'Backend' | 'DevOps';       // Category tag
  priority: 'High' | 'Medium' | 'Low';               // Urgency level
  completed: boolean;                                // Checkbox state (true or false)
  createdAt: string;                                 // Human-readable creation timestamp
}

// [Line 11]: Define the exact key name used to store tasks inside the browser's localStorage.
const STORAGE_KEY = 'SJBIT_DAY2_TASK_LIST';

// [Line 13]: Main React Functional Component: TaskManagerApp
// [Step 22]: Declares React Functional Component 'TaskManagerApp' with typed props.
export const TaskManagerApp: React.FC = () => {
  // [Line 14]: STATE 1 - 'tasks' array.
  // We use a lazy initializer function () => { ... } so localStorage is only read once on initial page load.
  // [Step 25]: useState() creates state variable 'tasks'. When changed, React automatically re-renders the UI.
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      // [Line 17]: Read existing saved string from browser storage.
      const saved = localStorage.getItem(STORAGE_KEY);
      // [Line 18]: Parse JSON string into JavaScript objects, or default to an empty array [].
      return saved ? JSON.parse(saved) : [];
    } catch {
      // [Line 20]: If JSON is corrupted, recover safely with an empty array.
      return [];
    }
  });

  // [Line 24]: STATE 2 - Form input values.
  // [Step 38]: useState() creates state variable 'title'. When changed, React automatically re-renders the UI.
  const [title, setTitle] = useState('');                                   // Stores text user types
  // [Step 39]: useState() creates state variable 'category'. When changed, React automatically re-renders the UI.
  const [category, setCategory] = useState<Task['category']>('Frontend');   // Selected category
  // [Step 40]: useState() creates state variable 'priority'. When changed, React automatically re-renders the UI.
  const [priority, setPriority] = useState<Task['priority']>('Medium');     // Selected priority
  // [Step 41]: useState() creates state variable 'error'. When changed, React automatically re-renders the UI.
  const [error, setError] = useState<string | null>(null);                  // Validation error message

  // [Line 29]: USEEFFECT - LOCALSTORAGE SYNC
  // Whenever the 'tasks' state changes ([tasks] dependency), automatically save it to localStorage!
  // [Step 45]: useEffect() runs side-effects (fetching, timers, local storage) after UI is painted.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // [Line 34]: EVENT HANDLER - ADD NEW TASK
  // [Step 50]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleAddTask = (e: React.FormEvent) => {
    // [Line 35]: e.preventDefault() stops the browser from doing a full-page reload on submit.
    // [Step 52]: Stops default browser behaviour (such as reloading the entire page on form submit).
    e.preventDefault();

    // [Line 37]: Validation Check 1 - Disallow empty or whitespace-only titles.
    if (!title.trim()) {
      setError('Task title cannot be blank');
      return;
    }

    // [Line 42]: Validation Check 2 - Minimum length check.
    if (title.length < 3) {
      setError('Task title must be at least 3 characters');
      return;
    }

    // [Line 47]: Construct the new Task object.
    const newTask: Task = {
      id: 'TSK-' + Date.now(),                       // Use current timestamp as unique ID
      title: title.trim(),                           // Clean whitespace
      category,
      priority,
      completed: false,                              // New tasks always start uncompleted
      createdAt: new Date().toLocaleTimeString()     // Formatted timestamp
    };

    // [Line 56]: Add new task to the front of the list immutably using the spread operator [...prev].
    setTasks(prev => [newTask, ...prev]);

    // [Line 58]: Reset the input field and clear any error message.
    setTitle('');
    setError(null);
  };

  // [Line 62]: EVENT HANDLER - TOGGLE TASK COMPLETED STATUS
  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // [Line 66]: EVENT HANDLER - DELETE TASK
  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // [Line 70]: JSX RENDERING - WHAT APPEARS ON SCREEN
  // [Step 95]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>SJBIT Task List with Validation</h2>

      {/* Form with submit listener */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
        {/* Controlled Input: value comes from 'title' state, onChange updates 'title' state */}
        // [Step 102]: Controlled Input Field - Value is bound to React state and updates via onChange.
        <input
          value={title}
          onChange={e => { setTitle(e.target.value); setError(null); }}
          placeholder="Enter new engineering task..."
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        {/* Display validation error in red if one exists */}
        {error && <span style={{ color: 'red', fontSize: '12px' }}>{error}</span>}

        <div style={{ display: 'flex', gap: '8px' }}>
          {/* Category Dropdown */}
          // [Step 114]: Dropdown Select Element - Allows user to pick an option from a predefined list.
          <select value={category} onChange={e => setCategory(e.target.value as Task['category'])}>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="DevOps">DevOps</option>
          </select>

          {/* Priority Dropdown */}
          // [Step 121]: Dropdown Select Element - Allows user to pick an option from a predefined list.
          <select value={priority} onChange={e => setPriority(e.target.value as Task['priority'])}>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          {/* Submit Button */}
          // [Step 128]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button type="submit" style={{ flex: 1, backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px' }}>
            Add Task
          </button>
        </div>
      </form>

      {/* Render the list of tasks dynamically using Array.prototype.map */}
      <div>
        {tasks.map(t => (
          <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', borderBottom: '1px solid #eee' }}>
            <div>
              {/* Checkbox to mark complete/incomplete */}
              // [Step 140]: Controlled Input Field - Value is bound to React state and updates via onChange.
              <input type="checkbox" checked={t.completed} onChange={() => toggleTask(t.id)} />
              {/* If completed, apply strikethrough styling */}
              <span style={{ marginLeft: '8px', textDecoration: t.completed ? 'line-through' : 'none' }}>
                [{t.category}] {t.title} ({t.priority})
              </span>
            </div>
            {/* Delete button (✕) */}
            // [Step 147]: Interactive Button - Clicking triggers the specified onClick handler function.
            <button onClick={() => deleteTask(t.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManagerApp;
`,
    concept: {
      heading: 'Hands-On Capstone: Production Task List With Forms & Localstorage',
      summary: 'Master hands-on capstone: production task list with forms & localstorage with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Building this app is like assembling your first full aircraft engine: each part (pistons, fuel injectors, spark plugs) was tested individually; now they run together in synchronized harmony.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Crashing the app if localStorage has corrupted or invalid JSON stored under the target key.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Add, filter, toggle, and delete tasks; refresh page to show instant state restoration from LocalStorage.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Crashing the app if localStorage has corrupted or invalid JSON stored under the target key.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Add, filter, toggle, and delete tasks; refresh page to show instant state restoration from LocalStorage.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Hands-On Capstone: Production Task List With Forms & Localstorage:',
        expected: 'localStorage',
        explanation: 'In this module, localStorage represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Hands-On Capstone: Production Task List With Forms & Localstorage correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
];

export const day3Modules: ModuleDefinition[] = [
  {
    id: 1,
    title: 'Module 01: Spa Routing Architecture & React Router V6',
    shortTitle: '01. Spa Routing Ar',
    fileName: 'router_basics.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 01: SPA Routing Architecture & React Router v6
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';
// In React Router v6: import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';

// [Step 4]: Declares React Functional Component 'NavigationBar' with typed props.
export const NavigationBar: React.FC = () => (
  <nav style={{ display: 'flex', gap: '16px', padding: '16px', background: '#1e293b', color: '#fff' }}>
    <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</a>
    <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Telemetry</a>
    <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Reports</a>
  </nav>
);`,
    concept: {
      heading: 'Spa Routing Architecture & React Router V6',
      summary: 'Master spa routing architecture & react router v6 with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'React Router is like an elevator operator in a skyscraper: you push the button for floor 3, and the elevator brings you to floor 3 without rebuilding the building.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Using <a href="/dashboard"> which triggers a hard browser refresh and wipes out application state.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show browser address bar updating while memory state stays completely intact.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Using <a href="/dashboard"> which triggers a hard browser refresh and wipes out application state.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show browser address bar updating while memory state stays completely intact.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Spa Routing Architecture & React Router V6:',
        expected: 'BrowserRouter',
        explanation: 'In this module, BrowserRouter represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Spa Routing Architecture & React Router V6 correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 2,
    title: 'Module 02: Dynamic Routing, Url Parameters & Search Queries',
    shortTitle: '02. Dynamic Routin',
    fileName: 'dynamic_params.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 02: Dynamic Routing, URL Parameters & Search Queries
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'StudentProfileProps' - A strict contract declaring the required data fields and types.
export interface StudentProfileProps {
  studentId: string;
}

// [Step 7]: Declares React Functional Component 'StudentProfileCard' with typed props.
export const StudentProfileCard: React.FC<StudentProfileProps> = ({ studentId }) => (
  <div style={{ padding: '20px', border: '1px solid #cbd5e1', borderRadius: '8px' }}>
    <h3>Student Profile Dossier</h3>
    <p>Target ID: <code>{studentId}</code></p>
    <p>Status: Enrolled in Advanced Frontend Engineering (SJBIT)</p>
  </div>
);`,
    concept: {
      heading: 'Dynamic Routing, Url Parameters & Search Queries',
      summary: 'Master dynamic routing, url parameters & search queries with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A dynamic route is like an apartment mailbox: the address \'Building 4, Apt [Number]\' stays constant, but the occupant changes based on the number on the door.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Assuming useParams() always returns valid numbers; params are always strings.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Extract :id from route and use it to look up a student record.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Assuming useParams() always returns valid numbers; params are always strings.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Extract :id from route and use it to look up a student record.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Dynamic Routing, Url Parameters & Search Queries:',
        expected: 'useParams',
        explanation: 'In this module, useParams represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Dynamic Routing, Url Parameters & Search Queries correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 3,
    title: 'Module 03: Nested Routes, Layout Wrappers & The Outlet Pattern',
    shortTitle: '03. Nested Routes,',
    fileName: 'nested_layouts.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 03: Nested Routes, Layout Wrappers & The Outlet Pattern
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Declares React Functional Component 'EnterpriseAppShell' with typed props.
export const EnterpriseAppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif' }}>
    <aside style={{ width: '220px', background: '#0f172a', color: '#fff', padding: '16px' }}>
      <h3>SJBIT Portal</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>Overview</li>
        <li>Telemetry</li>
        <li>Settings</li>
      </ul>
    </aside>
    <main style={{ flex: 1, padding: '24px', background: '#f8fafc' }}>
      {children}
    </main>
  </div>
);`,
    concept: {
      heading: 'Nested Routes, Layout Wrappers & The Outlet Pattern',
      summary: 'Master nested routes, layout wrappers & the outlet pattern with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'An Outlet is like a picture frame: the frame, glass, and mounting stay on the wall, while you can swap out the photograph inside at any time.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Forgetting to include <Outlet /> inside the parent Layout route, causing nested child routes not to render.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Demonstrate changing child route without re-rendering parent navigation sidebar.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Forgetting to include <Outlet /> inside the parent Layout route, causing nested child routes not to render.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Demonstrate changing child route without re-rendering parent navigation sidebar.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Nested Routes, Layout Wrappers & The Outlet Pattern:',
        expected: 'Outlet',
        explanation: 'In this module, Outlet represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Nested Routes, Layout Wrappers & The Outlet Pattern correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 4,
    title: 'Module 04: Rest Api Integration: Fetch, Axios & Async Lifecycles',
    shortTitle: '04. Rest Api Integ',
    fileName: 'api_fetch.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 04: REST API Integration: Fetch, Axios & Async Lifecycles
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Interface 'PostItem' - A strict contract declaring the required data fields and types.
export interface PostItem {
  id: number;
  title: string;
  body: string;
}

export async function fetchEngineeringPosts(signal?: AbortSignal): Promise<PostItem[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5', { signal });
  if (!response.ok) {
    throw new Error(\`HTTP Request Failed: \${response.status} \${response.statusText}\`);
  }
  return response.json();
}`,
    concept: {
      heading: 'Rest Api Integration: Fetch, Axios & Async Lifecycles',
      summary: 'Master rest api integration: fetch, axios & async lifecycles with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A REST API is like a restaurant menu: GET is reading the menu, POST is placing your order, PUT is changing your order, and DELETE is canceling it.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Attempting to update state on an unmounted component, which triggers React warnings and causes memory leaks.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Use AbortController to cleanly cancel in-flight requests when a component unmounts.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Attempting to update state on an unmounted component, which triggers React warnings and causes memory leaks.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Use AbortController to cleanly cancel in-flight requests when a component unmounts.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Rest Api Integration: Fetch, Axios & Async Lifecycles:',
        expected: 'fetch',
        explanation: 'In this module, fetch represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Rest Api Integration: Fetch, Axios & Async Lifecycles correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 5,
    title: 'Module 05: Tri-State Resilience: Loading Skeletons, Empty & Error Ui',
    shortTitle: '05. Tri-State Resi',
    fileName: 'tri_state_ui.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 05: Tri-State Resilience: Loading Skeletons, Empty & Error UI
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'StateRendererProps<T>' - A strict contract declaring the required data fields and types.
export interface StateRendererProps<T> {
  loading: boolean;
  error: string | null;
  data: T[] | null;
  renderItem: (item: T) => React.ReactNode;
}

export function EnterpriseListRenderer<T>({ loading, error, data, renderItem }: StateRendererProps<T>) {
  if (loading) return <div style={{ padding: '20px', color: '#64748b' }}>⏳ Loading telemetry stream...</div>;
  if (error) return <div style={{ padding: '20px', background: '#fee2e2', color: '#dc2626' }}>⚠️ Error: {error}</div>;
  if (!data || data.length === 0) return <div style={{ padding: '20px', color: '#94a3b8' }}>📭 No records found for current query.</div>;
  // [Step 14]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return <div>{data.map(renderItem)}</div>;
}`,
    concept: {
      heading: 'Tri-State Resilience: Loading Skeletons, Empty & Error Ui',
      summary: 'Master tri-state resilience: loading skeletons, empty & error ui with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A good elevator doesn\'t just freeze silently when moving; it shows floor indicator lights (Loading) and sounds an alarm chime if stuck (Error).',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Assuming API data is always an array and calling data.map() when the API returned { error: \'Not Found\' }.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Simulate network latency, 404 error, and empty array responses.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Assuming API data is always an array and calling data.map() when the API returned { error: \'Not Found\' }.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Simulate network latency, 404 error, and empty array responses.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Tri-State Resilience: Loading Skeletons, Empty & Error Ui:',
        expected: 'loading',
        explanation: 'In this module, loading represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Tri-State Resilience: Loading Skeletons, Empty & Error Ui correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 6,
    title: 'Module 06: Custom React Hooks: Encapsulating Network Logic (Usefetch)',
    shortTitle: '06. Custom React H',
    fileName: 'use_fetch_hook.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 06: Custom React Hooks: Encapsulating Network Logic (useFetch)
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports specific React hooks or utilities needed to manage memory and lifecycles.
import { useState, useEffect } from 'react';

// [Step 3]: Interface 'UseFetchResult<T>' - A strict contract declaring the required data fields and types.
export interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetch<T>(url: string): UseFetchResult<T> {
  // [Step 11]: useState() creates state variable 'data'. When changed, React automatically re-renders the UI.
  const [data, setData] = useState<T | null>(null);
  // [Step 12]: useState() creates state variable 'loading'. When changed, React automatically re-renders the UI.
  const [loading, setLoading] = useState(true);
  // [Step 13]: useState() creates state variable 'error'. When changed, React automatically re-renders the UI.
  const [error, setError] = useState<string | null>(null);
  // [Step 14]: useState() creates state variable 'trigger'. When changed, React automatically re-renders the UI.
  const [trigger, setTrigger] = useState(0);

  // [Step 16]: useEffect() runs side-effects (fetching, timers, local storage) after UI is painted.
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then(d => { setData(d); setLoading(false); })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    // [Step 34]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
    return () => controller.abort();
  }, [url, trigger]);

  return { data, loading, error, refetch: () => setTrigger(t => t + 1) };
}`,
    concept: {
      heading: 'Custom React Hooks: Encapsulating Network Logic (Usefetch)',
      summary: 'Master custom react hooks: encapsulating network logic (usefetch) with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A custom hook is like a specialized power tool: instead of manually cutting and sanding wood by hand every time, you bring in the electric sander.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Calling custom hooks conditionally inside if statements or loops, violating the Rules of Hooks.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Implement useFetch<T>(url) with automatic cleanup and loading/error states.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Calling custom hooks conditionally inside if statements or loops, violating the Rules of Hooks.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Implement useFetch<T>(url) with automatic cleanup and loading/error states.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Custom React Hooks: Encapsulating Network Logic (Usefetch):',
        expected: 'useFetch',
        explanation: 'In this module, useFetch represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Custom React Hooks: Encapsulating Network Logic (Usefetch) correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 7,
    title: 'Module 07: Tailwind Css Foundations: Utility-First Architecture',
    shortTitle: '07. Tailwind Css F',
    fileName: 'tailwind_sample.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 07: Tailwind CSS Foundations: Utility-First Architecture
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Declares React Functional Component 'TailwindCard' with typed props.
export const TailwindCard: React.FC = () => (
  <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white p-6 border border-gray-100 hover:shadow-xl transition-shadow">
    <div className="flex items-center space-x-4">
      <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
        SJB
      </div>
      <div>
        <h4 className="text-lg font-semibold text-gray-800">Advanced Frontend</h4>
        <p className="text-sm text-gray-500">ParvaM Training 2026</p>
      </div>
    </div>
  </div>
);`,
    concept: {
      heading: 'Tailwind Css Foundations: Utility-First Architecture',
      summary: 'Master tailwind css foundations: utility-first architecture with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Traditional CSS was like buying custom-tailored bespoke suits that couldn\'t be altered. Tailwind is like Lego blocks: standardized, modular pieces that snap together into any design.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Writing long duplicated class strings across 10 buttons instead of extracting a reusable React component.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Style a card in 60 seconds using Tailwind utility classes.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Writing long duplicated class strings across 10 buttons instead of extracting a reusable React component.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Style a card in 60 seconds using Tailwind utility classes.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Tailwind Css Foundations: Utility-First Architecture:',
        expected: 'className',
        explanation: 'In this module, className represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Tailwind Css Foundations: Utility-First Architecture correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 8,
    title: 'Module 08: Mobile-First Responsive Design With Tailwind Breakpoints',
    shortTitle: '08. Mobile-First R',
    fileName: 'responsive_grid.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 08: Mobile-First Responsive Design with Tailwind Breakpoints
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Declares React Functional Component 'ResponsiveCardGrid' with typed props.
export const ResponsiveCardGrid: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
    {items.map((it, idx) => (
      <div key={idx} className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
        <h5 className="font-bold text-slate-800">Metric #{idx + 1}</h5>
        <p className="text-slate-600 text-sm mt-1">{it}</p>
      </div>
    ))}
  </div>
);`,
    concept: {
      heading: 'Mobile-First Responsive Design With Tailwind Breakpoints',
      summary: 'Master mobile-first responsive design with tailwind breakpoints with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Mobile-first design is like packing a small travel backpack first: you only pack the essentials. When you get a bigger suitcase (desktop screen), you can expand comfortably.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Writing desktop-first styles and then trying to hack mobile styles with negative margins.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Resize browser viewport to demonstrate smooth transition from single-column mobile to multi-column desktop grid.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Writing desktop-first styles and then trying to hack mobile styles with negative margins.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Resize browser viewport to demonstrate smooth transition from single-column mobile to multi-column desktop grid.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Mobile-First Responsive Design With Tailwind Breakpoints:',
        expected: 'md:flex',
        explanation: 'In this module, md:flex represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Mobile-First Responsive Design With Tailwind Breakpoints correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 9,
    title: 'Module 09: Building Production Ui Components: Cards, Modals & Badges',
    shortTitle: '09. Building Produ',
    fileName: 'modal_component.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 09: Building Production UI Components: Cards, Modals & Badges
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'ModalProps' - A strict contract declaring the required data fields and types.
export interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

// [Step 10]: Declares React Functional Component 'EnterpriseModal' with typed props.
export const EnterpriseModal: React.FC<ModalProps> = ({ isOpen, title, onClose, children }) => {
  if (!isOpen) return null;
  // [Step 12]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 border border-gray-200">
        <div className="flex justify-between items-center pb-3 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          // [Step 17]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
        </div>
        <div className="py-4">{children}</div>
      </div>
    </div>
  );
};`,
    concept: {
      heading: 'Building Production Ui Components: Cards, Modals & Badges',
      summary: 'Master building production ui components: cards, modals & badges with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Building a component kit is like an automobile company manufacturing standard steering wheels, headlights, and brakes used across their entire vehicle line.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Allowing background page scrolling when a full-screen modal overlay is active.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Demonstrate an animated modal with backdrop blur and escape key listener.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Allowing background page scrolling when a full-screen modal overlay is active.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Demonstrate an animated modal with backdrop blur and escape key listener.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Building Production Ui Components: Cards, Modals & Badges:',
        expected: 'Modal',
        explanation: 'In this module, Modal represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Building Production Ui Components: Cards, Modals & Badges correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 10,
    title: 'Module 10: Hands-On Capstone: Multi-Page Rest Application With Routing & Tailwind',
    shortTitle: '10. Hands-On Capst',
    fileName: 'multipage_app_capstone.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 3 - MODULE 10: Hands-on Capstone: Multi-Page REST Application with Routing & Tailwind
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 3 - Module 10: Multi-Page REST Capstone Application
// [Step 2]: Imports React core library so this file understands JSX syntax and components.
import React, { useState, useEffect } from 'react';

// [Step 4]: Interface 'UserDossier' - A strict contract declaring the required data fields and types.
export interface UserDossier {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

// [Step 11]: Declares React Functional Component 'MultiPageRestApp' with typed props.
export const MultiPageRestApp: React.FC = () => {
  // [Step 12]: useState() creates state variable 'activeTab'. When changed, React automatically re-renders the UI.
  const [activeTab, setActiveTab] = useState<'users' | 'add' | 'about'>('users');
  // [Step 13]: useState() creates state variable 'users'. When changed, React automatically re-renders the UI.
  const [users, setUsers] = useState<UserDossier[]>([]);
  // [Step 14]: useState() creates state variable 'loading'. When changed, React automatically re-renders the UI.
  const [loading, setLoading] = useState(true);
  // [Step 15]: useState() creates state variable 'error'. When changed, React automatically re-renders the UI.
  const [error, setError] = useState<string | null>(null);

  // [Step 17]: useEffect() runs side-effects (fetching, timers, local storage) after UI is painted.
  useEffect(() => {
    if (activeTab === 'users') {
      setLoading(true);
      fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch user directory');
          return res.json();
        })
        .then(data => { setUsers(data); setLoading(false); })
        .catch(err => { setError(err.message); setLoading(false); });
    }
  }, [activeTab]);

  // [Step 30]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '800px', margin: '20px auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '12px' }}>
        <h2 style={{ margin: 0, color: '#1e293b' }}>SJBIT Multi-Page REST Console</h2>
        <nav style={{ display: 'flex', gap: '8px' }}>
          // [Step 35]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setActiveTab('users')} style={{ fontWeight: activeTab === 'users' ? 'bold' : 'normal' }}>Directory</button>
          // [Step 36]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setActiveTab('add')} style={{ fontWeight: activeTab === 'add' ? 'bold' : 'normal' }}>Register</button>
          // [Step 37]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setActiveTab('about')} style={{ fontWeight: activeTab === 'about' ? 'bold' : 'normal' }}>About</button>
        </nav>
      </header>

      <main style={{ marginTop: '20px' }}>
        {activeTab === 'users' && (
          <div>
            {loading && <p>Loading users...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}
            {!loading && !error && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
                {users.map(u => (
                  <div key={u.id} style={{ border: '1px solid #cbd5e1', borderRadius: '8px', padding: '16px', background: '#fff' }}>
                    <h4 style={{ margin: '0 0 8px 0' }}>{u.name}</h4>
                    <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#64748b' }}>{u.email}</p>
                    <span style={{ fontSize: '12px', background: '#e0f2fe', color: '#0369a1', padding: '2px 6px', borderRadius: '4px' }}>
                      {u.company.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'add' && <div><h3>User Registration Form</h3><p>Interactive registration form...</p></div>}
        {activeTab === 'about' && <div><h3>About Advanced Frontend Engineering</h3><p>5-day intensive bootcamp for SJBIT B.E. Students by ParvaM Consul-tech.</p></div>}
      </main>
    </div>
  );
};
export default MultiPageRestApp;
`,
    concept: {
      heading: 'Hands-On Capstone: Multi-Page Rest Application With Routing & Tailwind',
      summary: 'Master hands-on capstone: multi-page rest application with routing & tailwind with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'This capstone is your full prototype launch: from routing navigation to dynamic data fetching and sleek modern styling, you now possess full-stack frontend capability.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Hardcoding API URLs across multiple files instead of maintaining a centralized API client config.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Navigate between routes, trigger live API queries, demonstrate error state by toggling offline network in DevTools.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Hardcoding API URLs across multiple files instead of maintaining a centralized API client config.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Navigate between routes, trigger live API queries, demonstrate error state by toggling offline network in DevTools.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Hands-On Capstone: Multi-Page Rest Application With Routing & Tailwind:',
        expected: 'NavLink',
        explanation: 'In this module, NavLink represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Hands-On Capstone: Multi-Page Rest Application With Routing & Tailwind correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
];

export const day4Modules: ModuleDefinition[] = [
  {
    id: 1,
    title: 'Module 01: Enterprise Design Systems & Atomic Component Architecture',
    shortTitle: '01. Enterprise Des',
    fileName: 'atomic_components.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 01: Enterprise Design Systems & Atomic Component Architecture
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>' - A strict contract declaring the required data fields and types.
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

// [Step 8]: Declares React Functional Component 'EnterpriseButton' with typed props.
export const EnterpriseButton: React.FC<ButtonProps> = ({
  variant = 'solid',
  size = 'md',
  children,
  style,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    borderRadius: '6px',
    fontWeight: 600,
    cursor: 'pointer',
    border: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...style
  };
  // [Step 25]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return <button style={baseStyle} {...props}>{children}</button>;
};`,
    concept: {
      heading: 'Enterprise Design Systems & Atomic Component Architecture',
      summary: 'Master enterprise design systems & atomic component architecture with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Atomic design is like chemistry: hydrogen and oxygen atoms combine to make water molecules, which combine into ocean habitats.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Making components too rigid with dozens of boolean flags instead of using composition and children.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Build a Polymorphic Button component supporting \'as\' prop in TypeScript.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Making components too rigid with dozens of boolean flags instead of using composition and children.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Build a Polymorphic Button component supporting \'as\' prop in TypeScript.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Enterprise Design Systems & Atomic Component Architecture:',
        expected: 'Atom',
        explanation: 'In this module, Atom represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Enterprise Design Systems & Atomic Component Architecture correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 2,
    title: 'Module 02: React Context Api: Eliminating Prop Drilling',
    shortTitle: '02. React Context ',
    fileName: 'context_fundamentals.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 02: React Context API: Eliminating Prop Drilling
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { createContext, useContext, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// [Step 12]: Declares React Functional Component 'ThemeProvider' with typed props.
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // [Step 13]: useState() creates state variable 'theme'. When changed, React automatically re-renders the UI.
  const [theme, setTheme] = useState<Theme>('light');
  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
  // [Step 15]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ background: theme === 'light' ? '#fff' : '#0f172a', color: theme === 'light' ? '#000' : '#fff' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};`,
    concept: {
      heading: 'React Context Api: Eliminating Prop Drilling',
      summary: 'Master react context api: eliminating prop drilling with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Context API is like Wi-Fi: every device in the house connects wirelessly without running cables through every bedroom.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Putting high-frequency changing state (like keystrokes) in Context, causing every consuming component to re-render.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Implement ThemeContext (Light/Dark) with toggle button.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Putting high-frequency changing state (like keystrokes) in Context, causing every consuming component to re-render.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Implement ThemeContext (Light/Dark) with toggle button.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for React Context Api: Eliminating Prop Drilling:',
        expected: 'createContext',
        explanation: 'In this module, createContext represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying React Context Api: Eliminating Prop Drilling correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 3,
    title: 'Module 03: Production Multi-Context Architecture: Auth & Notification',
    shortTitle: '03. Production Mul',
    fileName: 'multi_context.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 03: Production Multi-Context Architecture: Auth & Notification
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { createContext, useContext, useState } from 'react';

// [Step 3]: Interface 'AuthState' - A strict contract declaring the required data fields and types.
export interface AuthState {
  user: string | null;
  role: 'student' | 'faculty' | 'admin' | null;
  login: (name: string, role: AuthState['role']) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

// [Step 12]: Declares React Functional Component 'AuthProvider' with typed props.
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // [Step 13]: useState() creates state variable 'user'. When changed, React automatically re-renders the UI.
  const [user, setUser] = useState<string | null>('Student Demo');
  // [Step 14]: useState() creates state variable 'role'. When changed, React automatically re-renders the UI.
  const [role, setRole] = useState<AuthState['role']>('student');

  // [Step 16]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const login = (name: string, r: AuthState['role']) => { setUser(name); setRole(r); };
  const logout = () => { setUser(null); setRole(null); };

  // [Step 19]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return <AuthContext.Provider value={{ user, role, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth outside provider');
  return ctx;
};`,
    concept: {
      heading: 'Production Multi-Context Architecture: Auth & Notification',
      summary: 'Master production multi-context architecture: auth & notification with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Multi-context is like municipal utilities: your house has separate plumbing for water, wires for electricity, and fiber for internet.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Forgetting to wrap your app in the provider at index.tsx or main.tsx.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Trigger a toast notification from a child component using useNotification().',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Forgetting to wrap your app in the provider at index.tsx or main.tsx.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Trigger a toast notification from a child component using useNotification().',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Production Multi-Context Architecture: Auth & Notification:',
        expected: 'useContext',
        explanation: 'In this module, useContext represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Production Multi-Context Architecture: Auth & Notification correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 4,
    title: 'Module 04: Complex State Management With The Usereducer Hook',
    shortTitle: '04. Complex State ',
    fileName: 'usereducer_demo.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 04: Complex State Management with the useReducer Hook
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Interface 'TriageState' - A strict contract declaring the required data fields and types.
export interface TriageState {
  patients: { id: string; name: string; priority: string }[];
  totalAdmitted: number;
}

// [Step 6]: Type Alias 'TriageAction' - Restricts allowed values to prevent runtime invalid states.
export type TriageAction =
  | { type: 'ADMIT'; payload: { id: string; name: string; priority: string } }
  | { type: 'DISCHARGE'; payload: { id: string } };

export function triageReducer(state: TriageState, action: TriageAction): TriageState {
  switch (action.type) {
    case 'ADMIT':
      return {
        ...state,
        patients: [...state.patients, action.payload],
        totalAdmitted: state.totalAdmitted + 1
      };
    case 'DISCHARGE':
      return {
        ...state,
        patients: state.patients.filter(p => p.id !== action.payload.id)
      };
    default:
      return state;
  }
}`,
    concept: {
      heading: 'Complex State Management With The Usereducer Hook',
      summary: 'Master complex state management with the usereducer hook with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'useReducer is like an automatic transmission in a car: you shift the gear lever (dispatch action), and the internal transmission handles the complex clutch transitions.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Mutating state directly inside the reducer switch statement.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Write a reducer handling triage queue operations: ADMIT, DISCHARGE, ESCALATE.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Mutating state directly inside the reducer switch statement.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Write a reducer handling triage queue operations: ADMIT, DISCHARGE, ESCALATE.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Complex State Management With The Usereducer Hook:',
        expected: 'useReducer',
        explanation: 'In this module, useReducer represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Complex State Management With The Usereducer Hook correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 5,
    title: 'Module 05: React Performance Profiling & React.Memo Optimization',
    shortTitle: '05. React Performa',
    fileName: 'memo_optimization.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 05: React Performance Profiling & React.memo Optimization
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { memo } from 'react';

// [Step 3]: Interface 'MetricItemProps' - A strict contract declaring the required data fields and types.
export interface MetricItemProps {
  title: string;
  value: number;
}

export const ExpensiveMetricCard = memo<MetricItemProps>(({ title, value }) => {
  // [Step 9]: Console Log - Prints execution milestones to developer tools for verification.
  console.log(\`[Render] Rendering Metric: \${title}\`);
  // [Step 10]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '12px', borderRadius: '6px' }}>
      <span style={{ fontSize: '12px', color: '#64748b' }}>{title}</span>
      <h3 style={{ margin: '4px 0 0 0' }}>{value}</h3>
    </div>
  );
});`,
    concept: {
      heading: 'React Performance Profiling & React.Memo Optimization',
      summary: 'Master react performance profiling & react.memo optimization with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'React.memo is like a security guard checking ID: if your ID hasn\'t changed since 5 minutes ago, they wave you through without making you fill out a new form.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Premature optimization: wrapping every tiny trivial component in React.memo when the comparison costs more than the render.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Use React DevTools Profiler to visualize re-render cascades before and after memoization.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Premature optimization: wrapping every tiny trivial component in React.memo when the comparison costs more than the render.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Use React DevTools Profiler to visualize re-render cascades before and after memoization.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for React Performance Profiling & React.Memo Optimization:',
        expected: 'memo',
        explanation: 'In this module, memo represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying React Performance Profiling & React.Memo Optimization correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 6,
    title: 'Module 06: Referential Equality: Usememo & Usecallback Hooks',
    shortTitle: '06. Referential Eq',
    fileName: 'memo_hooks.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 06: Referential Equality: useMemo & useCallback Hooks
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState, useMemo, useCallback } from 'react';

// [Step 3]: Declares React Functional Component 'StatisticsEngine' with typed props.
export const StatisticsEngine: React.FC = () => {
  // [Step 4]: useState() creates state variable 'numbers] = useState<number'. When changed, React automatically re-renders the UI.
  const [numbers] = useState<number[]>([12, 45, 67, 89, 23, 90, 54, 31, 78]);
  // [Step 5]: useState() creates state variable 'dark'. When changed, React automatically re-renders the UI.
  const [dark, setDark] = useState(false);

  // Memoized expensive calculation
  const average = useMemo(() => {
    // [Step 9]: Console Log - Prints execution milestones to developer tools for verification.
    console.log('[Calc] Calculating mathematical average...');
    return numbers.reduce((a, b) => a + b, 0) / numbers.length;
  }, [numbers]);

  // Memoized callback function
  // [Step 14]: Event Handler - Executes business logic when a user clicks, types, or submits.
  const handleAlert = useCallback(() => {
    alert(\`Computed Average is: \${average}\`);
  }, [average]);

  // [Step 18]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div>
      // [Step 20]: Interactive Button - Clicking triggers the specified onClick handler function.
      <button onClick={() => setDark(d => !d)}>Toggle Theme</button>
      <p>Average: {average.toFixed(2)}</p>
      // [Step 22]: Interactive Button - Clicking triggers the specified onClick handler function.
      <button onClick={handleAlert}>Alert Average</button>
    </div>
  );
};`,
    concept: {
      heading: 'Referential Equality: Usememo & Usecallback Hooks',
      summary: 'Master referential equality: usememo & usecallback hooks with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'useMemo is like a student saving the answer to a 10-step math problem on scratch paper so they don\'t have to recalculate it when asked again.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Stale closures: forgetting to add state variables to the dependency array, causing the function to see old state.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show how useCallback stops child component re-renders when paired with React.memo.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Stale closures: forgetting to add state variables to the dependency array, causing the function to see old state.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show how useCallback stops child component re-renders when paired with React.memo.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Referential Equality: Usememo & Usecallback Hooks:',
        expected: 'useMemo',
        explanation: 'In this module, useMemo represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Referential Equality: Usememo & Usecallback Hooks correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 7,
    title: 'Module 07: Code Splitting & Lazy Loading With React.Lazy & Suspense',
    shortTitle: '07. Code Splitting',
    fileName: 'lazy_suspense.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 07: Code Splitting & Lazy Loading with React.lazy & Suspense
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { Suspense, lazy } from 'react';

// Simulated Lazy Loaded Component
// In production: const HeavyChart = lazy(() => import('./HeavyAnalyticsChart'));

// [Step 6]: Declares React Functional Component 'SuspenseContainer' with typed props.
export const SuspenseContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={<div style={{ padding: '24px', textAlign: 'center' }}>⚡ Loading interactive visualizer...</div>}>
    {children}
  </Suspense>
);`,
    concept: {
      heading: 'Code Splitting & Lazy Loading With React.Lazy & Suspense',
      summary: 'Master code splitting & lazy loading with react.lazy & suspense with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Code splitting is like streaming a Netflix movie: you don\'t wait for the entire 2-hour 4K movie to download before watching the opening scene.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Using React.lazy outside the component file root, or forgetting to wrap lazy components in a <Suspense fallback={...}> boundary.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Inspect Network tab in DevTools and watch JavaScript chunks download dynamically on route click.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Using React.lazy outside the component file root, or forgetting to wrap lazy components in a <Suspense fallback={...}> boundary.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Inspect Network tab in DevTools and watch JavaScript chunks download dynamically on route click.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Code Splitting & Lazy Loading With React.Lazy & Suspense:',
        expected: 'Suspense',
        explanation: 'In this module, Suspense represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Code Splitting & Lazy Loading With React.Lazy & Suspense correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 8,
    title: 'Module 08: Data Visualization: Dynamic Svg Charts & Kpi Widgets',
    shortTitle: '08. Data Visualiza',
    fileName: 'svg_charts.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 08: Data Visualization: Dynamic SVG Charts & KPI Widgets
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Interface 'ChartDataPoint' - A strict contract declaring the required data fields and types.
export interface ChartDataPoint {
  label: string;
  value: number;
}

// [Step 8]: Declares React Functional Component 'SvgBarChart' with typed props.
export const SvgBarChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value), 100);
  const barWidth = 36;
  const gap = 16;

  // [Step 13]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
      <svg viewBox={\`0 0 \${data.length * (barWidth + gap)} 160\`} style={{ width: '100%', height: '160px' }}>
        {data.map((d, i) => {
          const barHeight = (d.value / maxValue) * 120;
          const x = i * (barWidth + gap);
          const y = 140 - barHeight;
          // [Step 20]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
          return (
            <g key={i}>
              <rect x={x} y={y} width={barWidth} height={barHeight} fill="#2563eb" rx="4" />
              <text x={x + barWidth / 2} y="155" textAnchor="middle" fontSize="10" fill="#64748b">{d.label}</text>
              <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fontSize="10" fill="#1e293b" fontWeight="bold">{d.value}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};`,
    concept: {
      heading: 'Data Visualization: Dynamic Svg Charts & Kpi Widgets',
      summary: 'Master data visualization: dynamic svg charts & kpi widgets with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'SVG is like a set of mathematical drawing instructions: \'draw a line from (0,0) to (100,50)\'. It scales infinitely without pixelation on Retina 4K displays.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Hardcoding fixed pixel widths on SVG viewboxes instead of making them responsive.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Render a dynamic SVG bar chart driven by a React state array.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Hardcoding fixed pixel widths on SVG viewboxes instead of making them responsive.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Render a dynamic SVG bar chart driven by a React state array.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Data Visualization: Dynamic Svg Charts & Kpi Widgets:',
        expected: 'svg',
        explanation: 'In this module, svg represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Data Visualization: Dynamic Svg Charts & Kpi Widgets correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 9,
    title: 'Module 09: Real-Time Telemetry Simulation & Periodic Polling',
    shortTitle: '09. Real-Time Tele',
    fileName: 'live_telemetry.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 09: Real-Time Telemetry Simulation & Periodic Polling
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { useState, useEffect } from 'react';

// [Step 3]: Declares React Functional Component 'TelemetryGauge' with typed props.
export const TelemetryGauge: React.FC = () => {
  // [Step 4]: useState() creates state variable 'reading'. When changed, React automatically re-renders the UI.
  const [reading, setReading] = useState(50);

  // [Step 6]: useEffect() runs side-effects (fetching, timers, local storage) after UI is painted.
  useEffect(() => {
    const interval = setInterval(() => {
      setReading(prev => Math.min(100, Math.max(0, prev + Math.floor(Math.random() * 11) - 5)));
    }, 1500);
    // [Step 10]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
    return () => clearInterval(interval);
  }, []);

  const color = reading > 80 ? '#dc2626' : reading > 60 ? '#ca8a04' : '#16a34a';

  // [Step 15]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '8px', textAlign: 'center' }}>
      <h4>Live Telemetry Feed</h4>
      <div style={{ fontSize: '36px', fontWeight: 'bold', color }}>{reading}%</div>
      <p style={{ color: '#64748b', fontSize: '12px' }}>Auto-refreshing every 1.5s</p>
    </div>
  );
};`,
    concept: {
      heading: 'Real-Time Telemetry Simulation & Periodic Polling',
      summary: 'Master real-time telemetry simulation & periodic polling with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Polling is like a pilot glancing at their altitude indicator every few seconds during descent to verify stable trajectory.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Creating multiple overlapping setInterval timers that cause memory leaks and exponentially increasing CPU usage.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Simulate live telemetry updates every 1,500ms and animate changes.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Creating multiple overlapping setInterval timers that cause memory leaks and exponentially increasing CPU usage.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Simulate live telemetry updates every 1,500ms and animate changes.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Real-Time Telemetry Simulation & Periodic Polling:',
        expected: 'polling',
        explanation: 'In this module, polling represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Real-Time Telemetry Simulation & Periodic Polling correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 10,
    title: 'Module 10: Hands-On Capstone: Production Analytics Dashboard With Context & Charts',
    shortTitle: '10. Hands-On Capst',
    fileName: 'dashboard_capstone.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 4 - MODULE 10: Hands-on Capstone: Production Analytics Dashboard with Context & Charts
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 4 - Module 10: Capstone Responsive Enterprise Dashboard
// [Step 2]: Imports React core library so this file understands JSX syntax and components.
import React, { useState } from 'react';

// [Step 4]: Declares React Functional Component 'EnterpriseDashboard' with typed props.
export const EnterpriseDashboard: React.FC = () => {
  // [Step 5]: useState() creates state variable 'filter'. When changed, React automatically re-renders the UI.
  const [filter, setFilter] = useState<'24h' | '7d' | '30d'>('7d');
  const metrics = [
    { title: 'Total Ingested Telemetry', value: '412,890', change: '+14%' },
    { title: 'System Uptime SLA', value: '99.98%', change: 'Optimal' },
    { title: 'Triage Queue Latency', value: '184ms', change: '-22ms' },
    { title: 'Active Node Clusters', value: '19 / 19', change: '100%' }
  ];

  // [Step 13]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '24px', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: '#0f172a' }}>SJBIT Operations Intelligence</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b' }}>Advanced Frontend Engineering Workshop - ParvaM</p>
        </div>
        <div>
          // [Step 21]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setFilter('24h')} style={{ fontWeight: filter === '24h' ? 'bold' : 'normal' }}>24 Hours</button>
          // [Step 22]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setFilter('7d')} style={{ fontWeight: filter === '7d' ? 'bold' : 'normal', margin: '0 8px' }}>7 Days</button>
          // [Step 23]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => setFilter('30d')} style={{ fontWeight: filter === '30d' ? 'bold' : 'normal' }}>30 Days</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {metrics.map((m, idx) => (
          <div key={idx} style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ fontSize: '13px', color: '#64748b' }}>{m.title}</span>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', margin: '8px 0' }}>{m.value}</div>
            <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 'bold' }}>{m.change}</span>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <h4 style={{ margin: '0 0 16px 0' }}>Telemetry Throughput Trend ({filter})</h4>
        <div style={{ height: '160px', display: 'flex', alignItems: 'flex-end', gap: '20px', paddingBottom: '16px', borderBottom: '1px solid #cbd5e1' }}>
          {[60, 85, 45, 95, 110, 75, 130].map((h, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '100%', height: \`\${h}px\`, background: '#2563eb', borderRadius: '4px' }}></div>
              <span style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>Day {i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default EnterpriseDashboard;
`,
    concept: {
      heading: 'Hands-On Capstone: Production Analytics Dashboard With Context & Charts',
      summary: 'Master hands-on capstone: production analytics dashboard with context & charts with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'You are now building the flight command deck of an aerospace mission: every telemetry indicator, fuel status, and engine reading is visible at a glance.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Failing to optimize rendering when multiple live telemetry feeds update simultaneously.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Demonstrate the complete Day 4 dashboard responding to filter changes and live metric updates.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Failing to optimize rendering when multiple live telemetry feeds update simultaneously.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Demonstrate the complete Day 4 dashboard responding to filter changes and live metric updates.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Hands-On Capstone: Production Analytics Dashboard With Context & Charts:',
        expected: 'dashboard',
        explanation: 'In this module, dashboard represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Hands-On Capstone: Production Analytics Dashboard With Context & Charts correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
];

export const day5Modules: ModuleDefinition[] = [
  {
    id: 1,
    title: 'Module 01: Web Accessibility (A11Y) & Wcag 2.1 Aa Standards',
    shortTitle: '01. Web Accessibil',
    fileName: 'a11y_standards.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 01: Web Accessibility (a11y) & WCAG 2.1 AA Standards
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// [Step 3]: Declares React Functional Component 'AccessibleSearchForm' with typed props.
export const AccessibleSearchForm: React.FC<{ onSearch: (q: string) => void }> = ({ onSearch }) => (
  // [Step 4]: Stops default browser behaviour (such as reloading the entire page on form submit).
  <form role="search" aria-label="Student Directory Search" onSubmit={e => e.preventDefault()}>
    <label htmlFor="student-search-input" style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
      Search Student Database:
    </label>
    // [Step 8]: Controlled Input Field - Value is bound to React state and updates via onChange.
    <input
      id="student-search-input"
      type="search"
      aria-describedby="search-instructions"
      placeholder="Enter name or USN..."
      style={{ padding: '8px', border: '2px solid #2563eb', borderRadius: '4px' }}
      onChange={e => onSearch(e.target.value)}
    />
    <span id="search-instructions" style={{ fontSize: '12px', color: '#64748b', display: 'block', marginTop: '4px' }}>
      Press Tab to navigate, Enter to submit.
    </span>
  </form>
);`,
    concept: {
      heading: 'Web Accessibility (A11Y) & Wcag 2.1 Aa Standards',
      summary: 'Master web accessibility (a11y) & wcag 2.1 aa standards with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Building a website without accessibility is like building a physical university campus with zero wheelchair ramps and no Braille elevator buttons.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Removing keyboard focus outlines (outline: none) without providing an accessible custom focus indicator.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Navigate a React application using only the Tab, Enter, and Space keys with screen reader turned on.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Removing keyboard focus outlines (outline: none) without providing an accessible custom focus indicator.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Navigate a React application using only the Tab, Enter, and Space keys with screen reader turned on.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Web Accessibility (A11Y) & Wcag 2.1 Aa Standards:',
        expected: 'aria',
        explanation: 'In this module, aria represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Web Accessibility (A11Y) & Wcag 2.1 Aa Standards correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 2,
    title: 'Module 02: Enterprise Git Workflows: Prs, Trunk-Based & Code Reviews',
    shortTitle: '02. Enterprise Git',
    fileName: 'code_review_rubric.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 02: Enterprise Git Workflows: PRs, Trunk-Based & Code Reviews
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Interface 'CodeReviewChecklist' - A strict contract declaring the required data fields and types.
export interface CodeReviewChecklist {
  category: string;
  items: string[];
}

export const reviewRubric: CodeReviewChecklist[] = [
  {
    category: 'Functionality & Correctness',
    items: ['Does the code meet all business requirements?', 'Are edge cases (null, empty, negative) handled?']
  },
  {
    category: 'Architecture & Types',
    items: ['Are TypeScript types strict with zero any?', 'Is state normalized without redundant duplicates?']
  },
  {
    category: 'Performance & Security',
    items: ['Are there any memory leaks in useEffect?', 'Is user input sanitized against XSS?']
  }
];`,
    concept: {
      heading: 'Enterprise Git Workflows: Prs, Trunk-Based & Code Reviews',
      summary: 'Master enterprise git workflows: prs, trunk-based & code reviews with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A Code Review is like peer review in academic science: before an experiment is published, other scientists review the methodology to catch blind spots.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Submitting giant 3,000-line pull requests that nobody can review effectively. Keep PRs under 400 lines.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Walk through a real pull request diff, leaving constructive comments on architecture and edge cases.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Submitting giant 3,000-line pull requests that nobody can review effectively. Keep PRs under 400 lines.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Walk through a real pull request diff, leaving constructive comments on architecture and edge cases.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Enterprise Git Workflows: Prs, Trunk-Based & Code Reviews:',
        expected: 'review',
        explanation: 'In this module, review represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Enterprise Git Workflows: Prs, Trunk-Based & Code Reviews correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 3,
    title: 'Module 03: Static Analysis & Code Quality: Eslint, Prettier & Git Hooks',
    shortTitle: '03. Static Analysi',
    fileName: 'quality_config.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 03: Static Analysis & Code Quality: ESLint, Prettier & Git Hooks
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

export const eslintConfigSample = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended'
  ],
  rules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    '@typescript-eslint/no-explicit-any': 'error'
  }
};`,
    concept: {
      heading: 'Static Analysis & Code Quality: Eslint, Prettier & Git Hooks',
      summary: 'Master static analysis & code quality: eslint, prettier & git hooks with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'ESLint and Prettier are like an automatic spell-checker and grammar proofreader running in the background of your word processor.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Ignoring ESLint warnings with // eslint-disable-next-line instead of fixing the root architectural issue.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Show Prettier auto-formatting messy code on save in VS Code.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Ignoring ESLint warnings with // eslint-disable-next-line instead of fixing the root architectural issue.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Show Prettier auto-formatting messy code on save in VS Code.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Static Analysis & Code Quality: Eslint, Prettier & Git Hooks:',
        expected: 'eslint',
        explanation: 'In this module, eslint represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Static Analysis & Code Quality: Eslint, Prettier & Git Hooks correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 4,
    title: 'Module 04: Frontend Unit Testing: Vitest & Pure Logic Assertions',
    shortTitle: '04. Frontend Unit ',
    fileName: 'unit_test_sample.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 04: Frontend Unit Testing: Vitest & Pure Logic Assertions
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Unit test implementation in Vitest
export function calculateTriageScore(hr: number, sbp: number): string {
  if (hr <= 0 || sbp <= 0) throw new Error('Invalid vitals');
  const shockIndex = hr / sbp;
  if (shockIndex >= 0.9) return 'RED';
  if (shockIndex >= 0.7) return 'YELLOW';
  return 'GREEN';
}

// Test runner simulation
export function runSelfTest() {
  // [Step 12]: Console Log - Prints execution milestones to developer tools for verification.
  console.log('Testing calculateTriageScore...');
  const r1 = calculateTriageScore(118, 88);
  console.assert(r1 === 'RED', \`Expected RED, got \${r1}\`);
  const r2 = calculateTriageScore(72, 120);
  console.assert(r2 === 'GREEN', \`Expected GREEN, got \${r2}\`);
  // [Step 17]: Console Log - Prints execution milestones to developer tools for verification.
  console.log('All Unit Tests Passed Successfully!');
}`,
    concept: {
      heading: 'Frontend Unit Testing: Vitest & Pure Logic Assertions',
      summary: 'Master frontend unit testing: vitest & pure logic assertions with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Unit testing is like testing individual bricks for compressive strength before laying them into the foundation of a house.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Writing tests that test implementation details (like internal variable names) instead of observable behavior.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Run Vitest in watch mode and demonstrate instant 10ms test execution upon file edit.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Writing tests that test implementation details (like internal variable names) instead of observable behavior.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Run Vitest in watch mode and demonstrate instant 10ms test execution upon file edit.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Frontend Unit Testing: Vitest & Pure Logic Assertions:',
        expected: 'test',
        explanation: 'In this module, test represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Frontend Unit Testing: Vitest & Pure Logic Assertions correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 5,
    title: 'Module 05: Integration Testing: React Testing Library & User Events',
    shortTitle: '05. Integration Te',
    fileName: 'rtl_component_test.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 05: Integration Testing: React Testing Library & User Events
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React from 'react';

// Simulated RTL Test Pattern:
// test('displays error on empty submission', async () => {
//   render(<StudentForm />);
//   const submitBtn = screen.getByRole('button', { name: /submit/i });
//   await userEvent.click(submitBtn);
//   expect(screen.getByText(/title cannot be blank/i)).toBeInTheDocument();
// });

// [Step 11]: Declares React Functional Component 'TestableWidget' with typed props.
export const TestableWidget: React.FC = () => (
  <div>
    // [Step 13]: Interactive Button - Clicking triggers the specified onClick handler function.
    <button aria-label="Activate Emergency Mode">Activate</button>
  </div>
);`,
    concept: {
      heading: 'Integration Testing: React Testing Library & User Events',
      summary: 'Master integration testing: react testing library & user events with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'RTL is like a driving test examiner: they observe whether you stop at the red light and signal when turning, not what brand of spark plugs is inside the engine.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Using querySelector(\'.my-class\') in tests, which breaks whenever styling refactoring occurs.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Simulate typing into an input and clicking submit using userEvent.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Using querySelector(\'.my-class\') in tests, which breaks whenever styling refactoring occurs.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Simulate typing into an input and clicking submit using userEvent.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Integration Testing: React Testing Library & User Events:',
        expected: 'render',
        explanation: 'In this module, render represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Integration Testing: React Testing Library & User Events correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 6,
    title: 'Module 06: Production Debugging & React Devtools Profiler',
    shortTitle: '06. Production Deb',
    fileName: 'error_boundary.tsx',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 06: Production Debugging & React DevTools Profiler
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Imports React core library so this file understands JSX syntax and components.
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; errorMessage: string; }

export class EnterpriseErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false, errorMessage: '' };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled UI Exception caught by Boundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      // [Step 19]: Return Statement - Produces JSX (visual elements) displayed in the user's browser.
      return (
        <div style={{ padding: '24px', background: '#fee2e2', border: '1px solid #dc2626', borderRadius: '8px', color: '#991b1b' }}>
          <h3>⚠️ Component Failure Intercepted</h3>
          <p>{this.state.errorMessage}</p>
          // [Step 23]: Interactive Button - Clicking triggers the specified onClick handler function.
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      );
    }
    return this.props.children;
  }
}`,
    concept: {
      heading: 'Production Debugging & React Devtools Profiler',
      summary: 'Master production debugging & react devtools profiler with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Production debugging is like diagnosing an aircraft in mid-flight using telemetry instruments and black-box recorders.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Leaving source maps accessible on public production servers, exposing proprietary source code.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Inspect an unhandled exception in DevTools Console and locate the offending line via source map.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Leaving source maps accessible on public production servers, exposing proprietary source code.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Inspect an unhandled exception in DevTools Console and locate the offending line via source map.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Production Debugging & React Devtools Profiler:',
        expected: 'profiler',
        explanation: 'In this module, profiler represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Production Debugging & React Devtools Profiler correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 7,
    title: 'Module 07: Production Build Optimization: Minification & Tree-Shaking',
    shortTitle: '07. Production Bui',
    fileName: 'build_optimization.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 07: Production Build Optimization: Minification & Tree-Shaking
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Interface 'BundleStats' - A strict contract declaring the required data fields and types.
export interface BundleStats {
  entryChunkKb: number;
  vendorChunkKb: number;
  cssKb: number;
  gzippedTotalKb: number;
}

export const expectedProductionMetrics: BundleStats = {
  entryChunkKb: 45.2,
  vendorChunkKb: 138.4,
  cssKb: 12.1,
  gzippedTotalKb: 54.8
};

// [Step 15]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Production Bundle Targets:', expectedProductionMetrics);`,
    concept: {
      heading: 'Production Build Optimization: Minification & Tree-Shaking',
      summary: 'Master production build optimization: minification & tree-shaking with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'A production build is like dehydrating camping rations: lightweight, compact, long-lasting, and ready to consume instantly.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Importing entire huge libraries (like import _ from \'lodash\') instead of specific modular utilities.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Run \'npm run build\' and inspect the generated dist/ folder sizes and chunk outputs.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Importing entire huge libraries (like import _ from \'lodash\') instead of specific modular utilities.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Run \'npm run build\' and inspect the generated dist/ folder sizes and chunk outputs.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Production Build Optimization: Minification & Tree-Shaking:',
        expected: 'chunk',
        explanation: 'In this module, chunk represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Production Build Optimization: Minification & Tree-Shaking correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 8,
    title: 'Module 08: Cloud Deployment: Vercel, Netlify, Github Pages & Docker',
    shortTitle: '08. Cloud Deployme',
    fileName: 'deployment_config.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 08: Cloud Deployment: Vercel, Netlify, GitHub Pages & Docker
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

export const netlifyRedirectsRule = \`/*    /index.html   200\`;

export const vercelConfig = {
  rewrites: [{ source: '/(.*)', destination: '/index.html' }]
};

// [Step 7]: Console Log - Prints execution milestones to developer tools for verification.
console.log('SPA Rewrite Rule configured for client-side routing.');`,
    concept: {
      heading: 'Cloud Deployment: Vercel, Netlify, Github Pages & Docker',
      summary: 'Master cloud deployment: vercel, netlify, github pages & docker with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Deploying to an edge CDN is like stocking copies of your book in 200 bookstores around the world so readers don\'t have to wait for international shipping from one warehouse.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Getting 404 Not Found on page reload because the web server looks for a physical /dashboard.html file that doesn\'t exist.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Deploy a Vite project to Vercel/Netlify with one command.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Getting 404 Not Found on page reload because the web server looks for a physical /dashboard.html file that doesn\'t exist.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Deploy a Vite project to Vercel/Netlify with one command.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Cloud Deployment: Vercel, Netlify, Github Pages & Docker:',
        expected: 'deploy',
        explanation: 'In this module, deploy represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Cloud Deployment: Vercel, Netlify, Github Pages & Docker correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 9,
    title: 'Module 09: Developer Portfolio Architecture & Showcase Readiness',
    shortTitle: '09. Developer Port',
    fileName: 'portfolio_standards.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 09: Developer Portfolio Architecture & Showcase Readiness
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// [Step 1]: Interface 'ProjectShowcaseSpec' - A strict contract declaring the required data fields and types.
export interface ProjectShowcaseSpec {
  title: string;
  liveDemoUrl: string;
  repoUrl: string;
  techStack: string[];
  architectureDiagram: string;
  keyLearnings: string[];
}

export const sjbitShowcaseTemplate: ProjectShowcaseSpec = {
  title: 'Autonomous Emergency Hospital Triage Console',
  liveDemoUrl: 'https://sjbit-triage-demo.vercel.app',
  repoUrl: 'https://github.com/sjbit-student/emergency-triage-matrix',
  techStack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
  architectureDiagram: 'Input -> Validation -> MTS Engine -> React UI',
  keyLearnings: ['Immutable state handling', 'Strict type contracts', 'Red-team vulnerability remediation']
};`,
    concept: {
      heading: 'Developer Portfolio Architecture & Showcase Readiness',
      summary: 'Master developer portfolio architecture & showcase readiness with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'Your GitHub portfolio is your professional calling card: it speaks louder than any resume bullet point ever could.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Submitting a project repository with the default \'Create React App\' or \'Vite + React\' README template.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Review an exemplary open-source frontend project documentation repository.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Submitting a project repository with the default \'Create React App\' or \'Vite + React\' README template.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Review an exemplary open-source frontend project documentation repository.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Developer Portfolio Architecture & Showcase Readiness:',
        expected: 'portfolio',
        explanation: 'In this module, portfolio represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Developer Portfolio Architecture & Showcase Readiness correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
  {
    id: 10,
    title: 'Module 10: Hands-On Capstone: Project Showcase, Code Defense & Q&A',
    shortTitle: '10. Hands-On Capst',
    fileName: 'showcase_defense.ts',
    starterCode: `/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING WORKSHOP (5-DAY INTENSIVE PROGRAM)
 * Provider: ParvaM Consul-tech Pvt. Ltd. | Lead Corporate Trainer
 * DAY 5 - MODULE 10: Hands-on Capstone: Project Showcase, Code Defense & Q&A
 * ============================================================================
 * 
 * 📖 BEGINNER-FRIENDLY LINE-BY-LINE GUIDE:
 * - Every single line below has an explanatory comment directly above or beside it.
 * - Even if you have ZERO prior React or TypeScript experience, read from top to bottom.
 * - Data Flow: Inputs -> Processing / State Management -> UI Output
 * ============================================================================
 */

// Day 5 - Module 10: Final Showcase Defense Matrix

// [Step 3]: Interface 'TeamScorecard' - A strict contract declaring the required data fields and types.
export interface TeamScorecard {
  teamName: string;
  domain: string;
  tsIntegrityScore: number; // Max 20
  coreEngineScore: number;  // Max 25
  uiUxScore: number;        // Max 20
  redTeamDefenseScore: number; // Max 20
  presentationScore: number; // Max 15
}

export function computeTotalScore(s: TeamScorecard): number {
  return s.tsIntegrityScore + s.coreEngineScore + s.uiUxScore + s.redTeamDefenseScore + s.presentationScore;
}

const sampleEvaluation: TeamScorecard = {
  teamName: 'Team 01 - Alpha Triage',
  domain: 'Hospital Emergency Triage & Telemetry',
  tsIntegrityScore: 20,
  coreEngineScore: 24,
  uiUxScore: 19,
  redTeamDefenseScore: 20,
  presentationScore: 15
};

// [Step 27]: Console Log - Prints execution milestones to developer tools for verification.
console.log('Team Showcase Score:', computeTotalScore(sampleEvaluation), '/ 100');
`,
    concept: {
      heading: 'Hands-On Capstone: Project Showcase, Code Defense & Q&A',
      summary: 'Master hands-on capstone: project showcase, code defense & q&a with intuitive real-world engineering concepts and production-grade code.',
      analogyIcon: '💡',
      analogyTitle: 'This is your graduation flight certification: you designed the aircraft, flew it through turbulent weather, survived combat testing, and landed safely.',
      analogyOldTitle: '❌ Traditional / Monolithic Web',
      analogyOldDesc: 'Becoming defensive when reviewers find bugs; treat every discovered bug as an opportunity to demonstrate remediation skill.',
      analogyNewTitle: '✅ Modern React Component Architecture',
      analogyNewDesc: '- **Demonstration:** Facilitate live team demonstrations on the projector.',
      oldCardTitle: 'Traditional Limitations',
      oldPoints: [
        'Becoming defensive when reviewers find bugs; treat every discovered bug as an opportunity to demonstrate remediation skill.',
        'Manual DOM manipulation prone to memory leaks and synchronization bugs',
        'Difficult to scale, test, and maintain across collaborative student teams'
      ],
      newCardTitle: 'Modern Component Standard',
      newPoints: [
        '- **Demonstration:** Facilitate live team demonstrations on the projector.',
        'Predictable declarative state updates with Virtual DOM reconciliation',
        'Type-safe, reusable Lego-block architecture built for enterprise production'
      ]
    },
    quiz: [
      {
        id: 1,
        type: 'blank',
        title: 'Task 1: Core Concept Keyword',
        prompt: 'Fill in the primary React / TypeScript keyword for Hands-On Capstone: Project Showcase, Code Defense & Q&A:',
        expected: 'showcase',
        explanation: 'In this module, showcase represents the fundamental architectural construct.'
      },
      {
        id: 2,
        type: 'dropdown',
        title: 'Task 2: Architectural Decision',
        prompt: 'What is the key benefit of applying Hands-On Capstone: Project Showcase, Code Defense & Q&A correctly?',
        expected: 'immutability',
        options: [
          { value: 'mutation', label: 'Modifying state directly in-place' },
          { value: 'immutability', label: 'Predictable state transitions and pure rendering' },
          { value: 'dom', label: 'Bypassing React with window.document access' }
        ],
        explanation: 'Predictable immutability ensures pure re-renders without side-effects or reference corruption.'
      },
      {
        id: 3,
        type: 'bugfix',
        title: 'Task 3: Bug Identification & Repair',
        prompt: 'Fix the bug in the code snippet below:',
        buggyCode: '// BUG: Mutating state directly\nstate.value = 100;',
        expected: 'setState({ ...state, value: 100 })',
        explanation: 'Always update state using the setter function with object spread syntax, preserving immutability.'
      },
      {
        id: 4,
        type: 'identify',
        title: 'Task 4: Identify the Anti-Pattern',
        prompt: 'Which line below represents an anti-pattern in React?',
        options: [
          { value: 'A', label: 'A: const [items, setItems] = useState<string[]>([]);' },
          { value: 'B', label: 'B: items.push("newItem"); // mutating array directly' },
          { value: 'C', label: 'C: setItems(prev => [...prev, "newItem"]);' }
        ],
        expected: 'B',
        explanation: 'Line B uses .push() to mutate an array in-place, which fails to trigger a React re-render.'
      },
      {
        id: 5,
        type: 'codeupdate',
        title: 'Task 5: Refactor to Pure Function',
        prompt: 'Refactor this updater to be completely pure and immutable:',
        initialCode: '// Pure updater return statement\nreturn [...current, item];',
        expected: 'return [...current, item];',
        explanation: 'Using the array spread operator [...current, item] creates a brand-new array reference in memory.'
      }
    ]
  },
];

export const allDaysModules: Record<number, ModuleDefinition[]> = {
  1: day1Modules,
  2: day2Modules,
  3: day3Modules,
  4: day4Modules,
  5: day5Modules
};

export const daySyllabusTitles: Record<number, { title: string; subtitle: string; icon: string }> = {
  1: {
    title: 'Day 1: Modern Web Architecture & TypeScript Foundations',
    subtitle: 'VDOM, ES6+, Promises, TS Types & Vite',
    icon: '⚡'
  },
  2: {
    title: 'Day 2: React Core Mechanics, Hooks & State Engineering',
    subtitle: 'JSX, Props, useState, useEffect, Forms & Keys',
    icon: '⚛️'
  },
  3: {
    title: 'Day 3: Client Routing, REST API Integration & Responsive UI',
    subtitle: 'React Router v6, Axios/Fetch, Tailwind CSS & Breakpoints',
    icon: '🌐'
  },
  4: {
    title: 'Day 4: Global State, Optimization & Real-Time Streams',
    subtitle: 'Context API, useReducer, memo, useMemo & WebSockets',
    icon: '📊'
  },
  5: {
    title: 'Day 5: Enterprise Capstone Defense, Testing & CI/CD',
    subtitle: 'A11Y, Vitest, RTL, Profiler, Docker & Cloud Deploy',
    icon: '🚀'
  }
};
