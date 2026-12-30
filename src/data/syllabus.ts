export interface FormulaItem {
  label: string
  latex: string
  note?: string
}

export interface TopicDetail {
  title: string
  summary: string
  keyPoints: string[]
}

export interface SectionData {
  id: string
  code: string
  title: string
  weightage: string
  difficulty: 'Core' | 'High Yield' | 'Scoring'
  overview: string
  topics: TopicDetail[]
  formulas: FormulaItem[]
  sectionTips: string[]
}

export const GATE_CS_SECTIONS: SectionData[] = [
  {
    id: 'eng-math',
    code: '01',
    title: 'Engineering Mathematics',
    weightage: '13–15 Marks',
    difficulty: 'High Yield',
    overview:
      'Foundation of GATE CS covering Discrete Mathematics, Linear Algebra, Calculus, and Probability & Statistics. Questions are highly predictable and formula-driven.',
    topics: [
      {
        title: 'Discrete Mathematics',
        summary: 'Propositional & first-order logic, sets, relations, functions, partial orders, lattices, groups, and graph theory.',
        keyPoints: [
          'Propositional equivalences, CNF/DNF, tautology checks, and quantifier negation.',
          'Equivalence relations, posets, Hasse diagrams, maximal/minimal vs greatest/least elements.',
          'Graph theory: handshaking lemma, planar graphs, Euler & Hamilton paths, chromatic number, trees.',
          'Combinatorics: recurrence relations, generating functions, pigeonhole principle, inclusion-exclusion.',
        ],
      },
      {
        title: 'Linear Algebra',
        summary: 'Matrices, determinants, systems of linear equations, eigenvalues, eigenvectors, and LU decomposition.',
        keyPoints: [
          'Rank of a matrix determines consistency and solution count of Ax = b.',
          'Sum of eigenvalues = trace(A); product of eigenvalues = det(A).',
          'Symmetric real matrices have real eigenvalues and orthogonal eigenvectors.',
        ],
      },
      {
        title: 'Calculus & Probability',
        summary: 'Limits, continuity, maxima/minima, integration, conditional probability, Bayes theorem, and standard distributions.',
        keyPoints: [
          'Uniform, Normal, Exponential, Poisson, and Binomial distributions.',
          'Mean, variance, covariance, and linearity of expectation (even for dependent variables).',
        ],
      },
    ],
    formulas: [
      { label: 'Handshaking Lemma', latex: '\\sum_{v \\in V} \\deg(v) = 2|E|', note: 'Sum of degrees is always even.' },
      { label: 'Euler Formula (Planar)', latex: 'v - e + f = 2', note: 'For connected planar graphs.' },
      { label: 'Eigenvalue Trace & Det', latex: '\\sum \\lambda_i = \\text{tr}(A), \\quad \\prod \\lambda_i = \\det(A)' },
      { label: 'Bayes Theorem', latex: 'P(A|B) = \\frac{P(B|A)P(A)}{P(B)}' },
    ],
    sectionTips: [
      'Always use small counterexamples (like n=2 or n=3) to eliminate false options in discrete math MSQs.',
      'Linearity of expectation E[X+Y] = E[X] + E[Y] holds even when X and Y are NOT independent.',
    ],
  },
  {
    id: 'digital-logic',
    code: '02',
    title: 'Digital Logic',
    weightage: '5–6 Marks',
    difficulty: 'Scoring',
    overview:
      'One of the highest-accuracy sections in GATE CS. Covers Boolean algebra, minimization, combinational/sequential circuits, and fixed/floating-point number representations.',
    topics: [
      {
        title: 'Boolean Algebra & K-Maps',
        summary: 'Minterms, maxterms, SOP/POS forms, prime implicants, essential prime implicants, and don’t-care conditions.',
        keyPoints: [
          'NAND and NOR are functionally complete (universal) gates.',
          'Consensus theorem eliminates redundant terms: AB + A’C + BC = AB + A’C.',
          'Always check wrap-around groups in 4-variable K-maps.',
        ],
      },
      {
        title: 'Combinational & Sequential Circuits',
        summary: 'MUX, decoders, adders, flip-flops (SR, JK, D, T), counters, and shift registers.',
        keyPoints: [
          'Ripple carry adder delay grows as O(n); carry lookahead adder reduces delay to O(log n).',
          'MOD-N counter needs at least ceil(log2 N) flip-flops.',
          'Know excitation tables of JK, D, and T flip-flops cold.',
        ],
      },
      {
        title: 'Number Representations',
        summary: '1’s/2’s complement arithmetic, overflow detection, and IEEE 754 single/double precision floating point.',
        keyPoints: [
          'Signed overflow in 2’s complement happens iff Carry-in to MSB != Carry-out of MSB.',
          'IEEE 754 single precision: 1 sign bit, 8 exponent bits (bias 127), 23 mantissa bits.',
        ],
      },
    ],
    formulas: [
      { label: '2’s Complement Range (n-bit)', latex: '[-2^{n-1},\\; 2^{n-1} - 1]' },
      { label: 'IEEE 754 Single Precision', latex: '(-1)^s \\times (1.M)_2 \\times 2^{E - 127}' },
      { label: 'MUX Implementation', latex: '2^n\\text{-to-}1 \\text{ MUX implements any } (n+1)\\text{-variable function}' },
    ],
    sectionTips: [
      'Convert Boolean expressions to truth tables only when <= 3 variables; otherwise use K-maps or Shannon expansion.',
      'In ripple counters, remember the output frequency of the k-th flip-flop is f / 2^k.',
    ],
  },
  {
    id: 'coa',
    code: '03',
    title: 'Computer Organization & Architecture',
    weightage: '8–10 Marks',
    difficulty: 'Core',
    overview:
      'Focuses on how hardware executes programs: addressing modes, ALU, control unit, pipelining, cache memory, and I/O interfaces.',
    topics: [
      {
        title: 'Pipelining & Hazards',
        summary: 'Instruction pipelining, speedup, CPI, structural/data/control hazards, forwarding, and branch stalls.',
        keyPoints: [
          'Pipeline clock cycle time = max stage delay + pipeline register delay.',
          'Data hazards: RAW (true), WAR (anti), WAW (output).',
          'Forwarding eliminates most ALU-ALU RAW stalls, but load-use still needs 1 stall cycle.',
        ],
      },
      {
        title: 'Memory Hierarchy & Cache',
        summary: 'Direct-mapped, fully associative, and k-way set-associative caches, write policies, and AMAT.',
        keyPoints: [
          'Physical address = Tag + Index (Set) + Block Offset.',
          'Write-through updates cache & memory together; write-back uses a dirty bit.',
          'Increasing associativity reduces conflict misses but increases tag comparison hardware.',
        ],
      },
      {
        title: 'I/O & Interrupts',
        summary: 'Programmed I/O, interrupt-driven I/O, and DMA transfer overhead calculations.',
        keyPoints: [
          'Cycle stealing in DMA pauses CPU for 1 bus cycle per word transferred.',
          'Burst mode transfers an entire block before returning the bus.',
        ],
      },
    ],
    formulas: [
      { label: 'Average Memory Access Time', latex: '\\text{AMAT} = h \\cdot T_c + (1 - h) \\cdot (T_c + T_m)' },
      { label: 'Pipeline Speedup', latex: 'S = \\frac{k}{1 + \\text{Stall cycles per instruction}}' },
      { label: 'CPU Execution Time', latex: 'T_{\\text{cpu}} = \\text{IC} \\times \\text{CPI} \\times T_{\\text{clk}}' },
    ],
    sectionTips: [
      'Read cache questions carefully: check whether the question says "word-addressable" or "byte-addressable".',
      'Always convert KB/MB/GB to powers of 2 (1 KB = 2^10 B) before splitting Tag/Set/Offset bits.',
    ],
  },
  {
    id: 'pds',
    code: '04',
    title: 'Programming & Data Structures',
    weightage: '10–12 Marks',
    difficulty: 'High Yield',
    overview:
      'Tests C programming semantics (pointers, recursion, static/global variables) and fundamental data structures (arrays, stacks, queues, linked lists, trees, heaps).',
    topics: [
      {
        title: 'C Programming & Recursion',
        summary: 'Pointer arithmetic, parameter passing, scoping, recursion trees, and static variable persistence.',
        keyPoints: [
          'Static variables are initialized once and persist across recursive calls.',
          'Array name decays to a pointer to its first element in most expressions.',
          'Trace recursion with a small call-stack table to avoid off-by-one errors.',
        ],
      },
      {
        title: 'Stacks, Queues & Linked Lists',
        summary: 'LIFO/FIFO operations, infix-postfix conversion, circular queues, and pointer manipulation.',
        keyPoints: [
          'A queue can be implemented using 2 stacks in O(1) amortized time.',
          'Circular queue full condition: (rear + 1) % N == front.',
        ],
      },
      {
        title: 'Trees, BSTs, AVL & Heaps',
        summary: 'Traversals, binary tree node/height bounds, BST properties, AVL rotations, and binary heaps.',
        keyPoints: [
          'Inorder traversal of a BST always produces sorted output.',
          'Building a heap with Floyd’s bottom-up algorithm takes O(n) time.',
          'Preorder + Inorder (or Postorder + Inorder) uniquely determines a binary tree.',
        ],
      },
    ],
    formulas: [
      { label: 'Full Binary Tree Leaves', latex: 'L = I + 1', note: 'L = leaves, I = internal nodes of degree 2.' },
      { label: 'Height of Complete Binary Tree', latex: 'h = \\lfloor \\log_2 n \\rfloor' },
      { label: 'Catalan Number (Unique BSTs)', latex: 'C_n = \\frac{1}{n+1} \\binom{2n}{n}' },
    ],
    sectionTips: [
      'In C pointer questions, draw boxes with dummy addresses (e.g., 1000, 1004) instead of guessing in your head.',
      'Remember that in a binary min-heap of n elements, the maximum element is always in one of the ceil(n/2) leaf nodes.',
    ],
  },
  {
    id: 'algorithms',
    code: '05',
    title: 'Algorithms',
    weightage: '7–9 Marks',
    difficulty: 'High Yield',
    overview:
      'Covers asymptotic analysis, recurrences, divide & conquer, greedy algorithms, dynamic programming, and graph algorithms.',
    topics: [
      {
        title: 'Asymptotic Analysis & Recurrences',
        summary: 'Big-O, Omega, Theta notations, Master Theorem, substitution, and recursion-tree methods.',
        keyPoints: [
          'Know exact growth order: 1 < log n < sqrt(n) < n < n log n < n^2 < 2^n < n!.',
          'Master Theorem covers T(n) = aT(n/b) + f(n) when a >= 1, b > 1.',
        ],
      },
      {
        title: 'Sorting, Greedy & DP',
        summary: 'Quick/Merge/Heap sort, Huffman coding, fractional knapsack, MST (Kruskal/Prim), and 0/1 knapsack, LCS, MCM.',
        keyPoints: [
          'Comparison-based sorting lower bound is Omega(n log n).',
          'Fractional knapsack is greedy; 0/1 knapsack requires dynamic programming.',
          'Dijkstra fails with negative edge weights; use Bellman-Ford instead.',
        ],
      },
      {
        title: 'Graph Algorithms',
        summary: 'BFS, DFS, topological sort, strongly connected components, shortest paths, and MST properties.',
        keyPoints: [
          'Cycle property & cut property determine unique MST edges.',
          'BFS finds shortest paths in unweighted graphs in O(V + E).',
        ],
      },
    ],
    formulas: [
      { label: 'Master Theorem', latex: 'T(n) = aT(n/b) + \\Theta(n^d)' },
      { label: 'Dijkstra (Min-Heap)', latex: 'O((V + E) \\log V)' },
      { label: 'Bellman-Ford', latex: 'O(V \\cdot E)' },
      { label: 'Floyd-Warshall', latex: 'O(V^3)' },
    ],
    sectionTips: [
      'When comparing two growth rates, take log of both functions — it makes comparisons like n^(log n) vs 2^(sqrt(n)) trivial.',
      'If all edge weights in a graph are distinct, the MST is always unique.',
    ],
  },
  {
    id: 'toc',
    code: '06',
    title: 'Theory of Computation',
    weightage: '7–9 Marks',
    difficulty: 'Core',
    overview:
      'Explores formal languages, automata (DFA, NFA, PDA, TM), grammars, pumping lemma, closure properties, and decidability.',
    topics: [
      {
        title: 'Regular Languages & Finite Automata',
        summary: 'DFA, NFA, epsilon-NFA, regular expressions, Myhill-Nerode theorem, and DFA minimization.',
        keyPoints: [
          'DFA and NFA have identical expressive power; subset construction can cause 2^n state blowup.',
          'Regular languages are closed under union, intersection, complement, concatenation, Kleene star, reversal.',
        ],
      },
      {
        title: 'Context-Free Languages & PDA',
        summary: 'CFG derivations, ambiguity, Chomsky Normal Form, DPDA vs NPDA, and closure properties.',
        keyPoints: [
          'CFLs are NOT closed under intersection or complement.',
          'DCFLs are closed under complement, NOT closed under union or intersection.',
        ],
      },
      {
        title: 'Turing Machines & Undecidability',
        summary: 'Decidable vs recursively enumerable languages, halting problem, and Rice theorem.',
        keyPoints: [
          'A language is recursive iff both L and its complement are RE.',
          'Any non-trivial semantic property of RE languages is undecidable (Rice theorem).',
        ],
      },
    ],
    formulas: [
      { label: 'Chomsky Hierarchy', latex: '\\text{REG} \\subsetneq \\text{DCFL} \\subsetneq \\text{CFL} \\subsetneq \\text{CSL} \\subsetneq \\text{REC} \\subsetneq \\text{RE}' },
      { label: 'Pumping Lemma (Regular)', latex: 's = xyz, \\; |xy| \\le p, \\; |y| \\ge 1, \\; xy^iz \\in L' },
    ],
    sectionTips: [
      'Memorize the closure property table (REG, DCFL, CFL, REC, RE) — it guarantees 1–2 easy marks every year.',
      'Intersection of a CFL with a Regular language is always a CFL.',
    ],
  },
  {
    id: 'compiler',
    code: '07',
    title: 'Compiler Design',
    weightage: '3–5 Marks',
    difficulty: 'Scoring',
    overview:
      'Small syllabus with high return on investment. Covers lexical analysis, parsing (LL, LR), syntax-directed translation, intermediate code, and optimization.',
    topics: [
      {
        title: 'Parsing (Top-Down & Bottom-Up)',
        summary: 'FIRST & FOLLOW sets, LL(1) parsing tables, LR(0), SLR(1), LALR(1), and CLR(1) parsers.',
        keyPoints: [
          'Parser power order: LL(1) vs LR(0) < SLR(1) < LALR(1) < CLR(1).',
          'Left-recursive or ambiguous grammars are never LL(1).',
          'LALR(1) has the same number of states as SLR(1)/LR(0), fewer than CLR(1).',
        ],
      },
      {
        title: 'SDT & Intermediate Code',
        summary: 'S-attributed vs L-attributed definitions, three-address code, SSA, basic blocks, and liveness analysis.',
        keyPoints: [
          'S-attributed definitions use only synthesized attributes (evaluated bottom-up).',
          'L-attributed definitions allow inherited attributes only from left siblings or parent.',
        ],
      },
    ],
    formulas: [
      { label: 'LR Power Hierarchy', latex: '\\text{LR}(0) \\subsetneq \\text{SLR}(1) \\subsetneq \\text{LALR}(1) \\subsetneq \\text{CLR}(1)' },
      { label: 'Left Recursion Removal', latex: 'A \\to A\\alpha \\mid \\beta \\implies A \\to \\beta A\', \\; A\' \\to \\alpha A\' \\mid \\varepsilon' },
    ],
    sectionTips: [
      'Always eliminate left recursion and apply left factoring before checking if a grammar is LL(1).',
      'Counting minimum temporary variables in 3-address code is quick if you draw the expression DAG.',
    ],
  },
  {
    id: 'os',
    code: '08',
    title: 'Operating System',
    weightage: '8–10 Marks',
    difficulty: 'High Yield',
    overview:
      'Covers processes, threads, CPU scheduling, synchronization, deadlocks, memory management, virtual memory, and file systems.',
    topics: [
      {
        title: 'CPU Scheduling',
        summary: 'FCFS, SJF, SRTF, Round Robin, Priority scheduling, turnaround time, and waiting time.',
        keyPoints: [
          'Turnaround Time = Completion Time - Arrival Time.',
          'Waiting Time = Turnaround Time - Burst Time.',
          'SRTF minimizes average waiting time for a given set of processes.',
        ],
      },
      {
        title: 'Synchronization & Deadlocks',
        summary: 'Critical section problem, mutexes, semaphores, classic problems, Coffman conditions, and Banker’s algorithm.',
        keyPoints: [
          '4 deadlock conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
          'Minimum resources to guarantee no deadlock for P processes needing max R_i each: sum(R_i - 1) + 1.',
        ],
      },
      {
        title: 'Memory Management & Paging',
        summary: 'Paging, multi-level page tables, TLB, page replacement (FIFO, LRU, Optimal), and thrashing.',
        keyPoints: [
          'FIFO suffers from Belady’s anomaly; LRU and Optimal (stack algorithms) do not.',
          'Effective Memory Access Time (EMAT) with TLB is a staple GATE numerical question.',
        ],
      },
    ],
    formulas: [
      { label: 'EMAT (with TLB)', latex: '\\text{EMAT} = h(t + m) + (1 - h)(t + 2m)' },
      { label: 'Deadlock-Free Min Resources', latex: 'R_{\\min} = \\sum_{i=1}^{n} (M_i - 1) + 1' },
      { label: 'Disk Access Time', latex: 'T = T_{\\text{seek}} + T_{\\text{rot}} + T_{\\text{transfer}}' },
    ],
    sectionTips: [
      'Always draw a clean Gantt chart for scheduling questions before computing waiting/turnaround times.',
      'In multi-level paging, the number of page-table memory accesses equals the number of paging levels.',
    ],
  },
  {
    id: 'dbms',
    code: '09',
    title: 'Databases',
    weightage: '6–8 Marks',
    difficulty: 'Scoring',
    overview:
      'Focuses on ER modeling, relational algebra, SQL, functional dependencies, normalization (1NF–BCNF), transactions, concurrency control, and indexing.',
    topics: [
      {
        title: 'Functional Dependencies & Normalization',
        summary: 'Attribute closure, candidate keys, minimal cover, lossless join, dependency preservation, and 1NF/2NF/3NF/BCNF.',
        keyPoints: [
          'Every binary decomposition is lossless iff the common attribute is a superkey of at least one table.',
          'BCNF eliminates all redundancy based on FDs but may lose dependency preservation.',
          '3NF is always both lossless AND dependency-preserving.',
        ],
      },
      {
        title: 'Transactions & Concurrency',
        summary: 'ACID properties, conflict vs view serializability, precedence graph, 2PL, timestamp ordering, and recoverability.',
        keyPoints: [
          'A schedule is conflict-serializable iff its precedence graph has no cycles.',
          'Strict 2PL guarantees both conflict serializability and cascadeless/strict recoverability.',
        ],
      },
      {
        title: 'SQL & Indexing (B / B+ Trees)',
        summary: 'Nested queries, GROUP BY / HAVING, NULL handling, primary/secondary indexes, and B/B+ tree orders.',
        keyPoints: [
          'COUNT(*) counts NULLs; COUNT(col) ignores NULLs.',
          'B+ tree stores all data pointers at leaf nodes linked sequentially for fast range queries.',
        ],
      },
    ],
    formulas: [
      { label: 'Normal Form Hierarchy', latex: '\\text{BCNF} \\subset \\text{3NF} \\subset \\text{2NF} \\subset \\text{1NF}' },
      { label: 'B+ Tree Non-Leaf Node', latex: 'p \\cdot P_{\\text{block}} + (p - 1) \\cdot K \\le B' },
    ],
    sectionTips: [
      'When finding candidate keys, start with attributes that NEVER appear on the RHS of any FD — they must be in every candidate key.',
      'In SQL questions with NOT IN, immediately check if the subquery can return NULL (it makes the outer result empty!).',
    ],
  },
  {
    id: 'cn',
    code: '10',
    title: 'Computer Networks',
    weightage: '7–9 Marks',
    difficulty: 'High Yield',
    overview:
      'Covers ISO/OSI & TCP/IP stacks, framing, error control, sliding window protocols, IPv4 subnetting/CIDR, routing, TCP/UDP, and application protocols.',
    topics: [
      {
        title: 'Flow Control & Data Link Layer',
        summary: 'Stop-and-Wait, Go-Back-N, Selective Repeat, efficiency, CSMA/CD, and Ethernet.',
        keyPoints: [
          'Efficiency depends on a = T_prop / T_trans.',
          'CSMA/CD requires frame transmission time >= 2 × propagation delay.',
        ],
      },
      {
        title: 'IPv4 Subnetting & Routing',
        summary: 'CIDR notation, subnet masks, supernetting, distance vector (RIP), and link state (OSPF).',
        keyPoints: [
          'Usable hosts in a /n subnet = 2^(32 - n) - 2 (excluding network & broadcast addresses).',
          'Distance vector suffers from count-to-infinity problem; split horizon mitigates it.',
        ],
      },
      {
        title: 'TCP Congestion Control',
        summary: '3-way handshake, slow start, congestion avoidance, AIMD, and flow control via advertised window.',
        keyPoints: [
          'Effective window = min(cwnd, rwnd).',
          'In slow start, cwnd doubles per RTT; in congestion avoidance, cwnd increases by 1 MSS per RTT.',
        ],
      },
    ],
    formulas: [
      { label: 'Stop-and-Wait Efficiency', latex: '\\eta = \\frac{1}{1 + 2a}, \\quad a = \\frac{T_{\\text{prop}}}{T_{\\text{trans}}}' },
      { label: 'Optimal Window Size', latex: 'W = 1 + 2a' },
      { label: 'GBN vs SR Seq Bits', latex: 'W_{\\text{GBN}} = 2^k - 1, \\quad W_{\\text{SR}} = 2^{k-1}' },
    ],
    sectionTips: [
      'Watch units in CN numericals: bandwidth is in bits/sec (10^6 for Mbps), while file size is often in Bytes (multiply by 8!).',
      'For CSMA/CD minimum frame size: L_min = 2 × Propagation Delay × Bandwidth.',
    ],
  },
  {
    id: 'aptitude',
    code: '11',
    title: 'General Aptitude',
    weightage: '15 Marks',
    difficulty: 'Scoring',
    overview:
      'Fixed 15 marks across all GATE papers. Covers Verbal, Quantitative, Analytical, and Spatial Aptitude. The easiest high-leverage marks on the exam.',
    topics: [
      {
        title: 'Quantitative & Analytical',
        summary: 'Percentages, ratios, work & time, speed/distance, permutations, probability, and logical deduction.',
        keyPoints: [
          'Practice fast mental math for percentages, squares, and ratios.',
          'Check boundary cases in seating/arrangement puzzles.',
        ],
      },
      {
        title: 'Verbal & Spatial',
        summary: 'Grammar, sentence completion, reading comprehension, paper folding, rotations, and mirror images.',
        keyPoints: [
          'Eliminate extreme or out-of-scope options in RC questions.',
          'Track asymmetric corners when solving spatial rotation/folding problems.',
        ],
      },
    ],
    formulas: [
      { label: 'Average Speed (equal dist)', latex: 'v_{\\text{avg}} = \\frac{2 v_1 v_2}{v_1 + v_2}' },
      { label: 'Work Together', latex: '\\frac{1}{T} = \\frac{1}{T_1} + \\frac{1}{T_2}' },
    ],
    sectionTips: [
      'Attempt General Aptitude in the first 20–25 minutes to lock in confident marks and warm up your brain.',
      'Never spend more than 2 minutes stuck on a single 1-mark aptitude question.',
    ],
  },
]
