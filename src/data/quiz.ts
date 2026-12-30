export interface QuizQuestion {
  id: string
  subject: string
  marks: 1 | 2
  question: string
  options: string[]
  answerIndex: number
  explanation: string
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    subject: 'Algorithms',
    marks: 1,
    question: 'What is the time complexity of building a binary heap from an unsorted array of n elements using Floyd’s bottom-up method?',
    options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
    answerIndex: 1,
    explanation: 'Most nodes are near the bottom of the tree and sift down only a few levels. Summing the work gives Θ(n).',
  },
  {
    id: 'q2',
    subject: 'Operating System',
    marks: 2,
    question: 'A system has 3 processes sharing 4 identical resources. Each process needs at most 2 resources. Is the system deadlock-free?',
    options: [
      'Yes, because 4 ≥ (2-1)+(2-1)+(2-1)+1',
      'No, because 3 × 2 = 6 > 4',
      'Yes, only if Round Robin scheduling is used',
      'Cannot be determined',
    ],
    answerIndex: 0,
    explanation: 'Minimum deadlock-free resources = sum(M_i - 1) + 1 = (1 + 1 + 1) + 1 = 4. Since we have 4 resources, deadlock is impossible.',
  },
  {
    id: 'q3',
    subject: 'Theory of Computation',
    marks: 1,
    question: 'Which of the following closure properties is FALSE for Context-Free Languages (CFLs)?',
    options: ['Union', 'Concatenation', 'Kleene Star', 'Intersection'],
    answerIndex: 3,
    explanation: 'CFLs are NOT closed under intersection or complementation. For example, {a^n b^n c^m} ∩ {a^m b^n c^n} = {a^n b^n c^n} which is not a CFL.',
  },
  {
    id: 'q4',
    subject: 'Computer Networks',
    marks: 1,
    question: 'In Selective Repeat ARQ with k-bit sequence numbers, what is the maximum sender window size?',
    options: ['2^k', '2^k - 1', '2^(k-1)', 'k'],
    answerIndex: 2,
    explanation: 'To avoid overlap between old and new sequence numbers at the receiver, W_sender + W_receiver ≤ 2^k, so each window is at most 2^(k-1).',
  },
  {
    id: 'q5',
    subject: 'DBMS',
    marks: 2,
    question: 'Which normal form always guarantees both lossless-join decomposition AND dependency preservation?',
    options: ['BCNF', '3NF', '4NF', '5NF'],
    answerIndex: 1,
    explanation: '3NF always has a lossless-join, dependency-preserving decomposition. BCNF guarantees lossless join but may sacrifice dependency preservation.',
  },
  {
    id: 'q6',
    subject: 'Digital Logic',
    marks: 1,
    question: 'In IEEE 754 single-precision (32-bit) floating-point representation, what is the exponent bias?',
    options: ['126', '127', '128', '1023'],
    answerIndex: 1,
    explanation: 'Single precision uses an 8-bit exponent field with bias 2^(8-1) - 1 = 127. Double precision uses 11 bits with bias 1023.',
  },
]
