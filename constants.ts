import { RoadmapMonth } from './types';

export const ROADMAP_DATA: RoadmapMonth[] = [
  {
    id: 1,
    title: "Foundations of Thinking",
    primaryFocus: "DSA Fundamentals",
    secondaryFocus: "Clean Coding Discipline",
    keyTopics: ["Arrays", "Hash Maps", "Two Pointers", "Sliding Window", "Time & Space Complexity", "Clean Functions", "Readable Code"],
    goals: ["Build problem-solving confidence", "Stop brute forcing", "Start thinking in patterns"],
    taskCore: "Solve 1 DSA problem in JavaScript; Write the learned pattern in one sentence",
    taskSecondary: "Refactor one small function in Apex for clarity",
    taskBoss: "Clean up one inefficient flow in Apex"
  },
  {
    id: 2,
    title: "Understanding Data",
    primaryFocus: "Core Data Structures",
    secondaryFocus: "Basic SQL",
    keyTopics: ["Linked Lists", "Stacks", "Queues", "Trees", "SQL SELECT, WHERE, JOIN", "Indexes concept"],
    goals: ["Understand data movement", "Stop misusing arrays everywhere"],
    taskCore: "Solve 1 data structure problem; Manually trace data flow",
    taskSecondary: "Read 5 minutes of SQL",
    taskBoss: "Improve Apex database schema or queries"
  },
  {
    id: 3,
    title: "Optimization Mindset",
    primaryFocus: "Intermediate DSA",
    secondaryFocus: "API Design",
    keyTopics: ["Binary Search", "Heaps", "Recursion", "Backtracking", "REST design", "Request/response boundaries"],
    goals: ["Build optimization instinct", "Design cleaner APIs"],
    taskCore: "Solve 1 problem; Write brute force then optimized solution",
    taskSecondary: "Improve one Apex API endpoint",
    taskBoss: "Remove one performance bottleneck in Apex"
  },
  {
    id: 4,
    title: "System Thinking",
    primaryFocus: "System Design Basics",
    secondaryFocus: "Databases Deep Dive",
    keyTopics: ["Client–Server", "Latency", "Caching", "Pagination", "Indexes", "Transactions", "Normalization"],
    goals: ["Stop designing naive systems"],
    taskCore: "Study one system design concept; Sketch simple diagram",
    taskSecondary: "Solve 1 DSA problem",
    taskBoss: "Add caching or pagination to Apex"
  },
  {
    id: 5,
    title: "Distributed Systems",
    primaryFocus: "Advanced System Design",
    secondaryFocus: "OS Fundamentals",
    keyTopics: ["Load balancing", "Stateless vs stateful", "Queues", "Async processing", "Processes vs threads", "Concurrency", "Memory basics"],
    goals: ["Understand system failures"],
    taskCore: "Study one distributed concept; Write 3 failure cases",
    taskSecondary: "Solve one graph or recursion problem",
    taskBoss: "Implement background job or async flow in Apex"
  },
  {
    id: 6,
    title: "Engineering Maturity",
    primaryFocus: "Architecture & Tradeoffs",
    secondaryFocus: "Graph Algorithms",
    keyTopics: ["CAP theorem", "Consistency models", "BFS", "DFS", "Architecture diagrams"],
    goals: ["Design consciously", "Stop overengineering"],
    taskCore: "Solve one BFS or DFS problem; Write solution tradeoffs",
    taskSecondary: "Update Apex architecture notes",
    taskBoss: "Refactor Apex module using tradeoff analysis"
  },
  {
    id: 7,
    title: "Production Engineering",
    primaryFocus: "DevOps Fundamentals",
    secondaryFocus: "Observability",
    keyTopics: ["Docker", "CI/CD", "Environment separation", "Logging", "Metrics"],
    goals: ["Become comfortable with deployment"],
    taskCore: "Learn one DevOps concept; Apply it locally",
    taskSecondary: "Add logs to one Apex feature",
    taskBoss: "Improve CI/CD or Docker setup"
  },
  {
    id: 8,
    title: "Reliability Engineering",
    primaryFocus: "Resilience & Scaling",
    secondaryFocus: "Networking",
    keyTopics: ["Retries", "Timeouts", "Circuit breakers", "HTTP", "DNS", "TCP"],
    goals: ["Build systems that survive failures"],
    taskCore: "Learn one reliability concept; Find one failure scenario in Apex",
    taskSecondary: "Improve error handling",
    taskBoss: "Implement rate limiting, retry, or timeout logic"
  },
  {
    id: 9,
    title: "Performance Engineering",
    primaryFocus: "Performance Optimization",
    secondaryFocus: "Cost Awareness",
    keyTopics: ["Profiling", "Bottlenecks", "DB optimization", "Cloud cost basics"],
    goals: ["Feel inefficiency instinctively"],
    taskCore: "Identify one inefficiency; Improve it measurably",
    taskSecondary: "Read 5 minutes on DB optimization",
    taskBoss: "Run performance profiling on Apex"
  },
  {
    id: 10,
    title: "Senior Thinking",
    primaryFocus: "Large-Scale Design",
    secondaryFocus: "Security Basics",
    keyTopics: ["Scalable architecture", "Auth & AuthZ", "Threat modeling", "Secrets management"],
    goals: ["Think long-term and defensively"],
    taskCore: "Study one large-scale design pattern; Write its tradeoffs",
    taskSecondary: "Improve Apex security in one place",
    taskBoss: "Redesign one Apex subsystem"
  },
  {
    id: 11,
    title: "Technical Leadership",
    primaryFocus: "Decision Making",
    secondaryFocus: "Documentation",
    keyTopics: ["Architecture Decision Records", "Design docs", "Tradeoff communication"],
    goals: ["Sound and think like a senior engineer"],
    taskCore: "Write one engineering decision with reasoning",
    taskSecondary: "Review Apex documentation",
    taskBoss: "Produce full Apex system design document"
  },
  {
    id: 12,
    title: "Mastery & Launch",
    primaryFocus: "Mastery Integration",
    secondaryFocus: "Interview Readiness",
    keyTopics: ["System review", "Refactoring", "Mock interviews", "Portfolio polish"],
    goals: ["Graduate into solid software engineer"],
    taskCore: "Combine DSA, design, and performance into one task",
    taskSecondary: "Solve interview problem or mock interview",
    taskBoss: "Final Apex refactor and portfolio polish"
  }
];

export const DAYS_IN_MONTH = 30;
export const WEEKS_IN_MONTH = 4;
