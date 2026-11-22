export const projectsData = [
  {
    id: "project-1",
    title: "Enterprise Distributed Core Banking Engine",
    category: "Microservices",
    summary: "High-throughput, event-driven microservices architecture processing transactional banking operations with fault tolerance and sub-50ms latency.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1000&auto=format&fit=crop",
    techStack: ["Java 21", "Spring Boot 3", "Spring Cloud", "Apache Kafka", "PostgreSQL", "Redis", "Docker", "AWS"],
    metrics: ["15,000+ Transactions/Sec", "99.99% Uptime", "Sub-50ms P99 Latency"],
    details: [
      "Architected using Domain-Driven Design (DDD) with decoupled services: Account Service, Transaction Engine, Ledger Service, and Notification Gateway.",
      "Implemented distributed transactions using the Saga Pattern (orchestration) to guarantee eventual consistency across microservices.",
      "Integrated Spring Cloud Gateway with Resilience4j circuit breakers, rate limiters, and OAuth2/JWT token validation.",
      "Deployed automated telemetry and tracing using OpenTelemetry and Prometheus/Grafana."
    ],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    featured: true
  },
  {
    id: "project-2",
    title: "Apt-Tech NextGen Learning & Placement Portal",
    category: "EdTech & Full Stack",
    summary: "Comprehensive EdTech ecosystem powering course delivery, student tracking, live coding evaluations, and placement pipelines across 32+ partner institutes.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
    techStack: ["React 19", "Spring Boot", "PostgreSQL", "Tailwind CSS", "WebSockets", "Docker Sandbox"],
    metrics: ["7,000+ Active Students", "32+ College Networks", "85% Placement Success"],
    details: [
      "Engineered an in-browser code editor with automated sandbox execution for Java, C++, and Python problem grading.",
      "Built multi-tenant role-based dashboards for College Placement Officers, Corporate Recruiters, Mentors, and Students.",
      "Integrated real-time interview scheduling, automated attendance analytics, and dynamic PDF resume generation.",
      "Enhanced student engagement through leaderboard gamification, streak tracking, and skill mastery badges."
    ],
    liveUrl: "https://rehans-portfolio-724a8f4b.base44.app",
    githubUrl: "https://github.com",
    featured: true
  },
  {
    id: "project-3",
    title: "Cloud-Native Scalable Healthcare & Telemedicine API",
    category: "Cloud Architecture",
    summary: "HIPAA-compliant healthcare management platform connecting patients, physicians, and lab diagnostics through resilient microservices.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop",
    techStack: ["Spring Boot 3", "PostgreSQL", "MongoDB", "AWS ECS", "Docker", "JWT / RBAC", "Swagger OpenAPI"],
    metrics: ["100k+ Patient Records", "Zero Security Breaches", "100% HIPAA Aligned"],
    details: [
      "Designed secure patient medical history management with column-level encryption for sensitive health information (PHI).",
      "Created appointment scheduling engine with automated conflict resolution and multi-time-zone synchronization.",
      "Deployed on AWS ECS Fargate with Application Load Balancer, Route 53, and multi-AZ RDS PostgreSQL failover.",
      "Implemented comprehensive audit trails and role-based access control protecting clinical records."
    ],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    featured: true
  },
  {
    id: "project-4",
    title: "Distributed High-Volume E-Commerce Backend",
    category: "Microservices",
    summary: "Reactive e-commerce architecture designed to handle flash sales with zero inventory overselling using distributed locks and asynchronous queues.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000&auto=format&fit=crop",
    techStack: ["Java 17", "Spring Boot", "Redis Cluster", "RabbitMQ", "MySQL", "React", "Docker"],
    metrics: ["Zero Stock Overselling", "50,000 Concurrent Carts", "Sub-100ms Checkout"],
    details: [
      "Prevented race conditions during concurrent flash sales using Redisson distributed lock mechanisms.",
      "Asynchronous order fulfillment and inventory decrementing via RabbitMQ queues and worker consumers.",
      "Integrated payment gateways (Stripe, Razorpay) with idempotent webhook consumers handling network retries.",
      "Built modern management portal in React for stock auditing, revenue reports, and shipment tracking."
    ],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    featured: false
  },
  {
    id: "project-5",
    title: "Automated Placement Readiness & Code Grader",
    category: "EdTech & Full Stack",
    summary: "Automated assessment platform evaluating student solutions against test suites with automated time and memory consumption profiling.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
    techStack: ["Spring Boot", "React", "Docker Container Runner", "PostgreSQL", "Tailwind CSS"],
    metrics: ["500,000+ Tests Evaluated", "4 Languages Supported", "Real-time Plagiarism Check"],
    details: [
      "Secure isolated container runner isolating untrusted student code submissions with strict CPU/memory limits.",
      "Automated complexity and style analyzer identifying suboptimal quadratic algorithms.",
      "Detailed diagnostic reports highlighting failed hidden test cases and edge scenario explanations."
    ],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    featured: false
  },
  {
    id: "project-6",
    title: "Real-Time Algorithmic Market Data Streamer",
    category: "Cloud Architecture",
    summary: "Ultra-low latency financial data aggregator streaming equity quotes, order-book depth, and technical indicators via WebSockets.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    techStack: ["Java 21", "Spring WebFlux", "WebSockets", "Redis Pub/Sub", "React 19", "Chart.js"],
    metrics: ["100,000 Updates/Sec", "< 15ms Pipeline Delay", "Non-blocking Reactive I/O"],
    details: [
      "Utilized Project Reactor (Spring WebFlux) for non-blocking reactive stream handling.",
      "Redis Pub/Sub message broker distributing price ticks across horizontally scaled WebSocket gateway nodes.",
      "High-frequency candlestick chart visualization in React rendering continuous 60fps tick charts."
    ],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    featured: false
  }
];
