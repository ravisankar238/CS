export type TipCategory = 'Shortcut' | 'Trap' | 'Memory Aid' | 'Strategy'

export interface TipItem {
  id: string
  category: TipCategory
  subject: string
  title: string
  detail: string
  example?: string
}

export const EXAM_TIPS: TipItem[] = [
  {
    id: 'tip-1',
    category: 'Strategy',
    subject: 'Exam Blueprint',
    title: 'Use the 180-Minute 3-Pass Rule',
    detail:
      'Pass 1 (0–70 min): Solve all 1-mark and easy 2-mark questions you know immediately. Pass 2 (70–145 min): Attempt medium numericals & multi-step problems. Pass 3 (145–180 min): Revisit marked-for-review questions and double-check NAT units.',
  },
  {
    id: 'tip-2',
    category: 'Trap',
    subject: 'Marking Scheme',
    title: 'No Negative Marking on MSQ & NAT',
    detail:
      'Only MCQs have negative marking (-1/3 for 1-mark, -2/3 for 2-mark). Always attempt every MSQ and NAT question — leaving them blank leaves free expected value on the table.',
  },
  {
    id: 'tip-3',
    category: 'Trap',
    subject: 'Computer Networks',
    title: 'Bytes vs Bits & 10^6 vs 2^20',
    detail:
      'Network bandwidth is usually given in decimal bits/sec (1 Mbps = 10^6 bps), while memory/cache sizes use binary bytes (1 MB = 2^20 Bytes). Mixing these is the #1 cause of wrong NAT answers.',
    example: '10 MB at 10 Mbps = (10 × 8 × 10^6) / (10 × 10^6) = 8 s (decimal) vs 8.39 s (binary).',
  },
  {
    id: 'tip-4',
    category: 'Shortcut',
    subject: 'DBMS',
    title: 'Instant Candidate Key Essential Attributes',
    detail:
      'Any attribute that NEVER appears on the right-hand side (RHS) of any functional dependency must be part of EVERY candidate key. Start your closure from those attributes.',
  },
  {
    id: 'tip-5',
    category: 'Trap',
    subject: 'DBMS',
    title: 'SQL NOT IN with NULL Values',
    detail:
      'If a subquery inside NOT IN returns even a single NULL value, the comparison evaluates to UNKNOWN for every row, and the outer query returns an EMPTY set.',
  },
  {
    id: 'tip-6',
    category: 'Memory Aid',
    subject: 'Theory of Computation',
    title: 'Closure Properties Cheat Order',
    detail:
      'Regular is closed under everything. CFL is NOT closed under Intersection or Complement. DCFL IS closed under Complement, NOT under Union or Intersection.',
  },
  {
    id: 'tip-7',
    category: 'Shortcut',
    subject: 'Operating System',
    title: 'Deadlock-Free Minimum Resources Formula',
    detail:
      'Instead of trial and error, if n processes each require at most M_i instances of a resource, the minimum instances needed to prevent deadlock is sum(M_i - 1) + 1.',
    example: '3 processes needing 3, 4, 2 resources → (2 + 3 + 1) + 1 = 7 resources.',
  },
  {
    id: 'tip-8',
    category: 'Trap',
    subject: 'Algorithms',
    title: 'Dijkstra Fails on Negative Edge Weights',
    detail:
      'Even without a negative cycle, Dijkstra can return a wrong shortest path if any edge weight is negative. Use Bellman-Ford whenever negative weights appear.',
  },
  {
    id: 'tip-9',
    category: 'Shortcut',
    subject: 'Algorithms',
    title: 'Take Logs to Compare Big-O Growth Rates',
    detail:
      'When comparing complicated functions like n^(log n) vs 2^(sqrt(n)), take log2 of both sides. The one with the larger log grows asymptotically faster.',
  },
  {
    id: 'tip-10',
    category: 'Memory Aid',
    subject: 'COA',
    title: 'Cache Misses: The 3 Cs',
    detail:
      'Compulsory (cold start — reduce by larger blocks), Capacity (cache too small — increase size), Conflict (set collision — increase associativity).',
  },
  {
    id: 'tip-11',
    category: 'Shortcut',
    subject: 'Digital Logic',
    title: 'Signed Overflow in 2’s Complement',
    detail:
      'You only need to check the sign bits: adding two positives yielding a negative, or two negatives yielding a positive, guarantees overflow (equivalently C_in(MSB) ≠ C_out(MSB)).',
  },
  {
    id: 'tip-12',
    category: 'Trap',
    subject: 'Engineering Mathematics',
    title: 'Linearity of Expectation Needs No Independence',
    detail:
      'Many students skip E[X + Y] = E[X] + E[Y] when X and Y are dependent. That formula ALWAYS holds. Only Var(X + Y) = Var(X) + Var(Y) requires zero covariance / independence.',
  },
  {
    id: 'tip-13',
    category: 'Shortcut',
    subject: 'Programming & DS',
    title: 'Heap Construction Is O(n), Not O(n log n)',
    detail:
      'Inserting n elements one by one takes O(n log n), but Floyd’s bottom-up build-heap algorithm takes strictly O(n) time.',
  },
  {
    id: 'tip-14',
    category: 'Memory Aid',
    subject: 'Compiler Design',
    title: 'LR Parser Power Ladder',
    detail:
      'LR(0) < SLR(1) < LALR(1) < CLR(1). Every grammar accepted by a weaker parser is accepted by all stronger ones. LALR(1) merges CLR states with identical LR(0) cores.',
  },
]
