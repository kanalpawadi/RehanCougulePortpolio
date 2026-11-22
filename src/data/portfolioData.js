export const personalInfo = {
  name: "Rehan R. Chougale",
  nickname: "Rehan Sir",
  title: "Chief Technology Officer & Enterprise Technical Consultant",
  headline: "Architecting Scalable Microservices & Empowering 7,000+ Next-Gen Engineers",
  bio: "Passionate technologist with dual leadership expertise spanning corporate enterprise consulting and large-scale technical training. As CTO at Apt-Tech Solutions, I have mentored 7,000+ engineers across 32+ partner institutes with an 85% placement record. Concurrently, as a Technical Consultant for a leading software MNC, I architect resilient microservices, cloud migrations, and mission-critical full-stack systems.",
  email: "rehanchougle2000@gmail.com",
  phone: "+91 7588171372",
  phoneFormatted: "+91 75881 71372",
  whatsappUrl: "https://wa.me/917588171372?text=Hello%20Rehan%20Sir%2C%20I%20would%20like%20to%20connect%20regarding%20training%2Fconsulting",
  location: "India (Open for Global Remote Consulting & On-Site Corporate Workshops)",
  linkedin: "https://www.linkedin.com/in/rehan-chougale-89634918a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  github: "https://github.com",
  profileImage: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68a4273ac3a39540724a8f4b/294fef358_16.png",
  aptTechLogo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68a4273ac3a39540724a8f4b/6fadf6770_apt-tech-logo-192.png",
  stats: [
    { title: "Students Mentored", value: "7000+", numericValue: 7000, suffix: "+", color: "from-purple-500 to-indigo-600" },
    { title: "Years Experience", value: "4+", numericValue: 4, suffix: "+", color: "from-pink-500 to-rose-600" },
    { title: "Partner Institutes", value: "32+", numericValue: 32, suffix: "+", color: "from-blue-500 to-cyan-600" },
    { title: "Placement Rate", value: "85%", numericValue: 85, suffix: "%", color: "from-emerald-500 to-teal-600" },
  ]
};

export const experiences = [
  {
    id: "cto-apt-tech",
    role: "Chief Technology Officer & Lead Technical Trainer",
    company: "Apt-Tech Solutions",
    period: "2021 - Present",
    type: "EdTech Leadership & Corporate Training",
    badge: "Leadership & Training",
    logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68a4273ac3a39540724a8f4b/6fadf6770_apt-tech-logo-192.png",
    description: "Driving the overarching technical vision, academic partnerships, and curriculum engineering at Apt-Tech Solutions. Spearheaded training ecosystems that turn college graduates into top-tier software engineers.",
    highlights: [
      "Mentored 7,000+ engineering graduates across India in Java Full Stack, Spring Boot, DSA, and Cloud Microservices.",
      "Established strategic institutional partnerships with 32+ engineering colleges and universities.",
      "Achieved an outstanding 85% placement success rate in tier-1 MNCs (TCS, Capgemini, Infosys, Cognizant, Wipro, Accenture).",
      "Designed and delivered intensive bootcamps on Data Structures, OOP, Microservices, and System Design.",
      "Architected custom internal learning platforms and coding assessment tools for automated evaluation."
    ],
    skills: ["Java Full Stack", "Spring Boot", "Microservices", "DSA", "System Design", "EdTech Leadership"]
  },
  {
    id: "tech-consultant-mnc",
    role: "Technical Consultant",
    company: "India's Leading Software MNC",
    period: "2021 - Present",
    type: "Enterprise Software Architecture",
    badge: "Enterprise Consulting",
    logo: null,
    description: "Leading enterprise projects in distributed microservices architecture, cloud migration, and high-throughput full-stack engineering at one of India's premier software multinational corporations.",
    highlights: [
      "Architected and deployed high-performance microservices using Spring Boot 3, Java 21, and Spring Cloud.",
      "Spearheaded cloud migration strategies transitioning legacy monoliths onto AWS and Microsoft Azure.",
      "Engineered mission-critical RESTful APIs with Redis distributed caching and Kafka event streaming.",
      "Implemented enterprise-grade security protocols utilizing OAuth 2.0, JWT, and API Gateway filters.",
      "Conducted architectural code reviews, performance tuning, and technical leadership across distributed agile squads."
    ],
    skills: ["Microservices", "Spring Cloud", "AWS / Azure", "PostgreSQL", "Docker", "Event-Driven Architecture"]
  }
];

export const skillsData = {
  categories: [
    {
      id: "languages",
      title: "Languages & Frameworks",
      icon: "Code2",
      skills: [
        { name: "Java (Core & Advanced)", level: 95, exp: "4+ years", category: "Backend" },
        { name: "Spring Boot 3", level: 92, exp: "4+ years", category: "Framework" },
        { name: "Spring Cloud & Microservices", level: 92, exp: "3+ years", category: "Architecture" },
        { name: "JavaScript / ES6+", level: 88, exp: "4+ years", category: "Frontend" },
        { name: "React.js", level: 85, exp: "3+ years", category: "Frontend" },
        { name: "C / C++", level: 82, exp: "5+ years", category: "Systems" },
        { name: "TypeScript", level: 80, exp: "2+ years", category: "Language" },
        { name: "Hibernate / JPA", level: 90, exp: "4+ years", category: "ORM" }
      ]
    },
    {
      id: "cloud",
      title: "Cloud, Microservices & Security",
      icon: "Cloud",
      skills: [
        { name: "Microservices Architecture", level: 92, exp: "3+ years", category: "Architecture" },
        { name: "API Gateway & Service Discovery", level: 88, exp: "3+ years", category: "Networking" },
        { name: "AWS (ECS, S3, EC2, RDS)", level: 85, exp: "3+ years", category: "Cloud" },
        { name: "Microsoft Azure (AZ-900)", level: 80, exp: "2+ years", category: "Cloud" },
        { name: "JWT & OAuth2 Security", level: 88, exp: "3+ years", category: "Security" },
        { name: "Docker & Containerization", level: 84, exp: "3+ years", category: "DevOps" },
        { name: "Apache Kafka / Event Streaming", level: 82, exp: "2+ years", category: "Messaging" }
      ]
    },
    {
      id: "databases",
      title: "Databases & Storage",
      icon: "Database",
      skills: [
        { name: "PostgreSQL", level: 90, exp: "4+ years", category: "RDBMS" },
        { name: "MySQL", level: 88, exp: "4+ years", category: "RDBMS" },
        { name: "MongoDB", level: 85, exp: "3+ years", category: "NoSQL" },
        { name: "Redis Caching", level: 84, exp: "2+ years", category: "In-Memory" },
        { name: "Query Optimization & Indexing", level: 86, exp: "3+ years", category: "Performance" }
      ]
    },
    {
      id: "tools",
      title: "Engineering Tools & QA",
      icon: "Wrench",
      skills: [
        { name: "Postman & API Testing", level: 92, exp: "4+ years", category: "Testing" },
        { name: "Git & GitHub Version Control", level: 90, exp: "4+ years", category: "VCS" },
        { name: "JUnit 5 & Mockito", level: 88, exp: "3+ years", category: "Testing" },
        { name: "Swagger / OpenAPI 3", level: 90, exp: "3+ years", category: "Docs" },
        { name: "Maven / Gradle Build", level: 90, exp: "4+ years", category: "Build" },
        { name: "CI/CD & GitHub Actions", level: 80, exp: "2+ years", category: "DevOps" }
      ]
    }
  ],
  coreCompetencies: [
    "Enterprise Microservices Architecture",
    "Java Full Stack Development",
    "Spring Boot Ecosystem",
    "Cloud Migration & Scaling",
    "High-Performance API Design",
    "Technical Mentorship & Curriculum Engineering",
    "Data Structures & Algorithmic Problem Solving",
    "Database Optimization & Modeling"
  ]
};

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Shivaji University, Kolhapur",
    duration: "2017 - 2021",
    grade: "85.5% (First Class with Distinction)",
    description: "Rigorous computer science curriculum with specialization in distributed computing, data structures, algorithm design, software engineering, and database systems."
  },
  {
    degree: "HSC (Higher Secondary - Science)",
    institution: "Narayana Junior College, Hyderabad",
    duration: "2015 - 2017",
    grade: "93.6%",
    description: "Intensive focus on Mathematics, Physics, and Computer Fundamentals."
  },
  {
    degree: "SSC (Secondary School Certificate)",
    institution: "Dr. Allama Iqbal High School",
    duration: "2015",
    grade: "91.4%",
    description: "Academic excellence with distinction across core science and mathematics."
  }
];

export const certificationsData = [
  {
    title: "AWS Cloud Fundamentals",
    issuer: "Amazon Web Services",
    code: "AWS-CF-CERT",
    color: "from-amber-500 to-orange-500",
    icon: "Cloud"
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft Certified",
    code: "AZ-900",
    color: "from-blue-500 to-cyan-500",
    icon: "ShieldCheck"
  },
  {
    title: "Advanced Java with JDBC & Enterprise Architecture",
    issuer: "Industry Standard Certification",
    code: "ADV-JAVA-E",
    color: "from-purple-500 to-indigo-500",
    icon: "Code"
  },
  {
    title: "Data Structures & OOP In-Depth",
    issuer: "Technical Competence Board",
    code: "DSA-OOP-PRO",
    color: "from-emerald-500 to-teal-500",
    icon: "Terminal"
  },
  {
    title: "Java Full Stack with React 2.0",
    issuer: "Capgemini / CG Certified",
    code: "CG-JFS-202",
    color: "from-pink-500 to-rose-500",
    icon: "Layers"
  },
  {
    title: "C / C++ with Functional & Systems Programming",
    issuer: "Technical Mastery Examination (Score: 84%)",
    code: "CPP-SYS-84",
    color: "from-violet-500 to-purple-600",
    icon: "Cpu"
  }
];
