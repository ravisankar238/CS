export interface ImportantTopic {
  id: string
  subject: string
  topic: string
  priority: 'Must Do' | 'High Yield' | 'Scoring'
  avgQuestions: string
}

export interface QuestionPaper {
  year: number
  sets: string
  organizer: string
  highlight: string
  difficulty: 'Easy–Moderate' | 'Moderate' | 'Moderate–Hard'
}

export const IMPORTANT_TOPICS: ImportantTopic[] = [
  { id: 'it-1', subject: 'Algorithms', topic: 'Asymptotic Analysis, Recurrences & Master Theorem', priority: 'Must Do', avgQuestions: '2–3 Qs' },
  { id: 'it-2', subject: 'Operating System', topic: 'CPU Scheduling, Deadlocks & Banker’s Algorithm', priority: 'Must Do', avgQuestions: '2–3 Qs' },
  { id: 'it-3', subject: 'Operating System', topic: 'Paging, Multi-level Page Tables, TLB & LRU/FIFO', priority: 'Must Do', avgQuestions: '2–3 Qs' },
  { id: 'it-4', subject: 'DBMS', topic: 'Functional Dependencies, Candidate Keys & Normalization (3NF/BCNF)', priority: 'Must Do', avgQuestions: '2–3 Qs' },
  { id: 'it-5', subject: 'DBMS', topic: 'Conflict/View Serializability, 2PL & Precedence Graph', priority: 'High Yield', avgQuestions: '1–2 Qs' },
  { id: 'it-6', subject: 'Computer Networks', topic: 'IPv4 Subnetting, CIDR & Routing', priority: 'Must Do', avgQuestions: '2–3 Qs' },
  { id: 'it-7', subject: 'Computer Networks', topic: 'Stop-and-Wait, Go-Back-N, Selective Repeat & TCP', priority: 'High Yield', avgQuestions: '2 Qs' },
  { id: 'it-8', subject: 'COA', topic: 'Cache Mapping (Direct/Set-Assoc) & AMAT', priority: 'Must Do', avgQuestions: '2–3 Qs' },
  { id: 'it-9', subject: 'COA', topic: 'Instruction Pipelining, Hazards & Speedup', priority: 'High Yield', avgQuestions: '1–2 Qs' },
  { id: 'it-10', subject: 'TOC', topic: 'Regular Languages, DFA Minimization & Closure Properties', priority: 'Must Do', avgQuestions: '2–3 Qs' },
  { id: 'it-11', subject: 'TOC', topic: 'Decidability, Rice Theorem & Halting Problem', priority: 'High Yield', avgQuestions: '1–2 Qs' },
  { id: 'it-12', subject: 'Digital Logic', topic: 'K-Maps, Boolean Algebra & Flip-Flop Counters', priority: 'Scoring', avgQuestions: '2–3 Qs' },
  { id: 'it-13', subject: 'Compiler Design', topic: 'FIRST/FOLLOW, LL(1), LR(0)/SLR/LALR/CLR Parsers', priority: 'Scoring', avgQuestions: '2 Qs' },
  { id: 'it-14', subject: 'Engineering Math', topic: 'Eigenvalues, Rank, Graph Theory & Bayes Theorem', priority: 'Must Do', avgQuestions: '4–5 Qs' },
]

export const QUESTION_PAPERS: QuestionPaper[] = [
  { year: 2025, sets: 'Set 1 & Set 2', organizer: 'IIT Roorkee', highlight: 'Strong focus on OS paging, COA cache, and discrete math MSQs.', difficulty: 'Moderate' },
  { year: 2024, sets: 'Set 1 & Set 2', organizer: 'IISc Bengaluru', highlight: 'Conceptual TOC decidability & multi-statement DBMS SQL queries.', difficulty: 'Moderate–Hard' },
  { year: 2023, sets: 'Single Set', organizer: 'IIT Kanpur', highlight: 'Balanced paper with classic algorithms & CN subnetting numericals.', difficulty: 'Moderate' },
  { year: 2022, sets: 'Single Set', organizer: 'IIT Kharagpur', highlight: 'Heavy weightage on C pointers, recursion, and pipelining.', difficulty: 'Moderate–Hard' },
  { year: 2021, sets: 'Set 1 & Set 2', organizer: 'IIT Bombay', highlight: 'Introduced MSQs alongside MCQ and NAT questions.', difficulty: 'Moderate' },
  { year: 2020, sets: 'Single Set', organizer: 'IIT Delhi', highlight: 'High-scoring Digital Logic, Compiler Design, and General Aptitude.', difficulty: 'Easy–Moderate' },
]
