export const coursesData = [
  {
    id: "course-java-fullstack",
    title: "Java Full Stack Masterclass (Placement Edition)",
    category: "Java Full Stack",
    tag: "Most Popular",
    duration: "4 Months",
    schedule: "Live Interactive + Hands-on Lab Sessions",
    level: "Beginner to Enterprise Pro",
    rating: 4.95,
    enrolledCount: "2,800+",
    fee: "₹14,999",
    originalFee: "₹24,999",
    discount: "40% OFF",
    posterUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
    description: "The definitive full-stack program designed by Rehan Sir. From Core Java object-oriented principles to building production-grade Spring Boot 3 microservices with modern React frontends.",
    features: [
      "Core Java 21, Multi-threading, JVM internals, OOP",
      "Spring Boot 3, Spring Data JPA, Hibernate, REST APIs",
      "Modern React 19, Tailwind CSS, State Management",
      "PostgreSQL & MySQL Database Design & Query Tuning",
      "4 Live Capstone Enterprise Projects",
      "Placement Mock Interviews & Resume Review"
    ],
    curriculum: [
      { module: "Module 1", title: "Core Java & OOP Deep Dive", topics: "JVM Architecture, Collections, Streams API, Concurrency, Generics" },
      { module: "Module 2", title: "Database Architecture", topics: "SQL Optimization, Normalization, PostgreSQL, Indexing & Transactions" },
      { module: "Module 3", title: "Spring Boot 3 & Enterprise Architecture", topics: "Dependency Injection, Spring MVC, RESTful Services, JPA/Hibernate" },
      { module: "Module 4", title: "Modern Frontend with React", topics: "Hooks, Router, Tailwind, Axios integration, State management" },
      { module: "Module 5", title: "Security & Deployment", topics: "JWT authentication, Spring Security 6, Docker containerization" }
    ],
    status: "Upcoming Cohort (Filling Fast)"
  },
  {
    id: "course-microservices-cloud",
    title: "Enterprise Microservices & Cloud Architecture",
    category: "Microservices",
    tag: "Advanced / Architecture",
    duration: "2.5 Months",
    schedule: "Weekend Intensive Bootcamps",
    level: "Intermediate to Advanced",
    rating: 4.98,
    enrolledCount: "1,650+",
    fee: "₹18,499",
    originalFee: "₹29,999",
    discount: "38% OFF",
    posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    description: "Master distributed systems from an active MNC Technical Consultant. Build resilient, scalable microservices architectures using Spring Cloud, Apache Kafka, Docker, and AWS.",
    features: [
      "Distributed Systems Patterns: Circuit Breaker, Saga, CQRS",
      "Spring Cloud Gateway, Netflix Eureka / Consul Service Registry",
      "Event-Driven Architecture with Apache Kafka & RabbitMQ",
      "Distributed Caching with Redis & Resilient Transactions",
      "AWS Deployment (ECS, S3, RDS, CloudWatch)",
      "Zero-downtime CI/CD Pipelines with Docker"
    ],
    curriculum: [
      { module: "Module 1", title: "Microservices Foundations", topics: "Decomposing Monoliths, Domain Driven Design, 12-Factor App" },
      { module: "Module 2", title: "Service Discovery & Gateway", topics: "Spring Cloud Gateway, Eureka, Resilience4j, Rate Limiting" },
      { module: "Module 3", title: "Event Streaming with Kafka", topics: "Producers, Consumers, Kafka Streams, Schema Registry" },
      { module: "Module 4", title: "Distributed Data & Saga", topics: "2-Phase Commit vs Saga Pattern, Axon framework basics" },
      { module: "Module 5", title: "Observability & Cloud", topics: "Prometheus, Grafana, OpenTelemetry, AWS ECS deployment" }
    ],
    status: "Upcoming Cohort"
  },
  {
    id: "course-dsa-placement",
    title: "DSA, Problem Solving & Placement Masterclass",
    category: "Data Structures",
    tag: "High Placement Conversion",
    duration: "3 Months",
    schedule: "Live Interactive Problem Solving",
    level: "All Levels (Targeting Tier-1 MNCs)",
    rating: 4.96,
    enrolledCount: "3,200+",
    fee: "₹11,999",
    originalFee: "₹19,999",
    discount: "40% OFF",
    posterUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    description: "The proven training blueprint that empowered 7,000+ students to crack technical interviews at Capgemini, TCS, Infosys, Cognizant, and product firms.",
    features: [
      "350+ Curated LeetCode & Interview Problems",
      "Deep dive into Arrays, Strings, Trees, Graphs, DP",
      "Time & Space Complexity analysis mastery",
      "Mock Technical Interviews with personalized feedback",
      "Aptitude, Core CS (OS, DBMS, Networks) preparation",
      "Placement referral assistance through 32+ partner networks"
    ],
    curriculum: [
      { module: "Module 1", title: "Algorithmic Thinking & Math", topics: "Bit Manipulation, Big-O Notation, Recursion & Backtracking" },
      { module: "Module 2", title: "Linear Structures", topics: "Arrays, Two Pointers, Sliding Window, Linked Lists, Stacks & Queues" },
      { module: "Module 3", title: "Non-Linear Structures", topics: "Binary Trees, BST, Heaps, Graph BFS/DFS, Disjoint Set" },
      { module: "Module 4", title: "Dynamic Programming", topics: "1D/2D DP, Knapsack, Longest Common Subsequence, Memoization" },
      { module: "Module 5", title: "System Design & Interview Readiness", topics: "Low Level Design, High Level Design concepts, Mock Rounds" }
    ],
    status: "Enrolling Now"
  },
  {
    id: "course-spring-boot-security",
    title: "Complete Spring Boot 3 & Security (OAuth2/JWT)",
    category: "Spring Boot",
    tag: "Specialized Skill",
    duration: "2 Months",
    schedule: "Weekend Live Sessions",
    level: "Intermediate",
    rating: 4.93,
    enrolledCount: "1,200+",
    fee: "₹9,999",
    originalFee: "₹16,999",
    discount: "41% OFF",
    posterUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop",
    description: "Deep dive into Spring Boot 3 internals, Spring Security 6, OAuth2 Resource Server, role-based authorization, and JWT authentication token handling.",
    features: [
      "Spring Security 6 modern filter chain architecture",
      "Stateless JWT Authentication with Refresh Token rotation",
      "OAuth2 Social Login & Single Sign-On (SSO)",
      "Role-Based Access Control (RBAC) & Method-level security",
      "Production-ready secure REST APIs",
      "Automated testing with JUnit 5 & MockMvc"
    ],
    curriculum: [
      { module: "Module 1", title: "Spring Boot 3 Under The Hood", topics: "Auto-configuration, Custom Starters, Actuator, Profiles" },
      { module: "Module 2", title: "Spring Security Architecture", topics: "SecurityFilterChain, AuthenticationProvider, PasswordEncoders" },
      { module: "Module 3", title: "JWT Deep Dive", topics: "Access tokens, Refresh tokens, Blacklisting with Redis" },
      { module: "Module 4", title: "OAuth 2.0 & OIDC", topics: "Authorization Code Flow, Resource Server configuration" }
    ],
    status: "Upcoming Cohort"
  },
  {
    id: "course-react-fullstack",
    title: "React.js 19, Modern UI & Full-Stack Integration",
    category: "React",
    tag: "Modern Frontend",
    duration: "2 Months",
    schedule: "Live Interactive + Projects",
    level: "Beginner to Intermediate",
    rating: 4.91,
    enrolledCount: "1,450+",
    fee: "₹8,999",
    originalFee: "₹14,999",
    discount: "40% OFF",
    posterUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop",
    description: "Learn React the industry way: modern functional components, custom hooks, Tailwind CSS, Framer Motion animations, TypeScript, and seamless Spring Boot backend connectivity.",
    features: [
      "React 19 Server Actions, Hooks (useTransition, useActionState)",
      "Modern Tailwind CSS & Framer Motion UI animations",
      "State Management (Zustand & Redux Toolkit)",
      "Axios interceptors for secure JWT REST communication",
      "Responsive Dark/Light mode theme architectures",
      "Production deployment on Vercel & Netlify"
    ],
    curriculum: [
      { module: "Module 1", title: "Modern JavaScript & React Core", topics: "ES6+, JSX, Virtual DOM, Components, Props & State" },
      { module: "Module 2", title: "Hooks & Lifecycle", topics: "useState, useEffect, useMemo, useCallback, Custom Hooks" },
      { module: "Module 3", title: "Styling & Motion", topics: "Tailwind CSS, Responsive Design, Framer Motion transitions" },
      { module: "Module 4", title: "Backend Integration & Auth", topics: "Axios instances, Protected Routes, JWT session handling" }
    ],
    status: "Upcoming Cohort"
  },
  {
    id: "course-api-testing",
    title: "Master API Engineering & Automation Testing",
    category: "API Testing",
    tag: "QA & Testing Mastery",
    duration: "1.5 Months",
    schedule: "Live Weekend Cohort",
    level: "All Levels",
    rating: 4.90,
    enrolledCount: "950+",
    fee: "₹7,999",
    originalFee: "₹12,999",
    discount: "38% OFF",
    posterUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    description: "Comprehensive industry preparation for API verification, Postman collection automation, RestAssured scripting, contract validation, and CI/CD quality gates.",
    features: [
      "Postman scripting, environment variables, automated runners",
      "RestAssured Java framework for automated API testing",
      "Schema validation with JSON Schema & Swagger OpenAPI",
      "Performance and load testing with Apache JMeter",
      "Mocking servers and API stubbing",
      "Integration into Jenkins and GitHub Actions CI pipelines"
    ],
    curriculum: [
      { module: "Module 1", title: "REST Protocols & Postman", topics: "HTTP methods, Headers, Status codes, Postman collections & assertions" },
      { module: "Module 2", title: "RestAssured Automation", topics: "BDD syntax, Request/Response specifications, POJO serialization" },
      { module: "Module 3", title: "Security & Performance", topics: "Token-based testing, Payload fuzzing, Load testing fundamentals" }
    ],
    status: "Upcoming Cohort"
  }
];
