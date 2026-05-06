import type { Course, Project, Resource } from "@/types";

export const courseData: Course = {
  title: "Backend Development Mastery",
  description:
    "A comprehensive journey from backend fundamentals to production-ready engineering.",
  phases: [
    {
      id: "phase-1",
      number: 1,
      title: "Backend Fundamentals",
      description: "Understanding the web, servers, HTTP, and backend architecture",
      icon: "server",
      estimatedDuration: "2 weeks",
      lessons: [
        {
          id: "lesson-1-1",
          slug: "what-is-backend",
          title: "What is Backend Development?",
          description: "Understanding the server-side of web applications",
          phaseId: "phase-1",
          order: 1,
          estimatedReadTime: 8,
          difficulty: "beginner",
          tags: ["fundamentals", "overview"],
          contentPath: "/content/phase-1/what-is-backend.mdx",
        },
        {
          id: "lesson-1-2",
          slug: "how-web-works",
          title: "How the Web Works",
          description: "HTTP, DNS, browsers, and request-response cycle",
          phaseId: "phase-1",
          order: 2,
          estimatedReadTime: 12,
          difficulty: "beginner",
          tags: ["fundamentals", "http"],
          contentPath: "/content/phase-1/how-web-works.mdx",
        },
        {
          id: "lesson-1-3",
          slug: "client-server-architecture",
          title: "Client-Server Architecture",
          description: "Understanding how clients and servers communicate",
          phaseId: "phase-1",
          order: 3,
          estimatedReadTime: 10,
          difficulty: "beginner",
          tags: ["architecture", "fundamentals"],
          contentPath: "/content/phase-1/client-server-architecture.mdx",
        },
        {
          id: "lesson-1-4",
          slug: "apis-explained",
          title: "APIs Explained",
          description: "REST, GraphQL, and API design principles",
          phaseId: "phase-1",
          order: 4,
          estimatedReadTime: 15,
          difficulty: "beginner",
          tags: ["api", "rest"],
          contentPath: "/content/phase-1/apis-explained.mdx",
        },
      ],
    },
    {
      id: "phase-2",
      number: 2,
      title: "JavaScript Foundations",
      description: "Deep dive into JavaScript for backend development",
      icon: "code",
      estimatedDuration: "3 weeks",
      lessons: [
        {
          id: "lesson-2-1",
          slug: "js-essentials",
          title: "JavaScript Essentials",
          description: "Variables, types, functions, and control flow",
          phaseId: "phase-2",
          order: 1,
          estimatedReadTime: 15,
          difficulty: "beginner",
          tags: ["javascript", "basics"],
          contentPath: "/content/phase-2/js-essentials.mdx",
        },
        {
          id: "lesson-2-2",
          slug: "async-javascript",
          title: "Asynchronous JavaScript",
          description: "Callbacks, Promises, async/await patterns",
          phaseId: "phase-2",
          order: 2,
          estimatedReadTime: 18,
          difficulty: "intermediate",
          tags: ["javascript", "async"],
          contentPath: "/content/phase-2/async-javascript.mdx",
        },
        {
          id: "lesson-2-3",
          slug: "modules-patterns",
          title: "Modules & Design Patterns",
          description: "ES Modules, CommonJS, and backend patterns",
          phaseId: "phase-2",
          order: 3,
          estimatedReadTime: 12,
          difficulty: "intermediate",
          tags: ["javascript", "patterns"],
          contentPath: "/content/phase-2/modules-patterns.mdx",
        },
      ],
    },
    {
      id: "phase-3",
      number: 3,
      title: "Node.js & Express",
      description: "Building servers and APIs with Node.js and Express",
      icon: "terminal",
      estimatedDuration: "4 weeks",
      lessons: [
        {
          id: "lesson-3-1",
          slug: "nodejs-intro",
          title: "Introduction to Node.js",
          description: "Runtime, event loop, and built-in modules",
          phaseId: "phase-3",
          order: 1,
          estimatedReadTime: 12,
          difficulty: "beginner",
          tags: ["nodejs", "runtime"],
          contentPath: "/content/phase-3/nodejs-intro.mdx",
        },
        {
          id: "lesson-3-2",
          slug: "express-basics",
          title: "Express.js Fundamentals",
          description: "Routing, middleware, and request handling",
          phaseId: "phase-3",
          order: 2,
          estimatedReadTime: 15,
          difficulty: "beginner",
          tags: ["express", "routing"],
          contentPath: "/content/phase-3/express-basics.mdx",
        },
        {
          id: "lesson-3-3",
          slug: "rest-api-design",
          title: "RESTful API Design",
          description: "Best practices for building REST APIs",
          phaseId: "phase-3",
          order: 3,
          estimatedReadTime: 20,
          difficulty: "intermediate",
          tags: ["api", "rest", "design"],
          contentPath: "/content/phase-3/rest-api-design.mdx",
        },
        {
          id: "lesson-3-4",
          slug: "error-handling",
          title: "Error Handling & Validation",
          description: "Middleware errors, validation, and debugging",
          phaseId: "phase-3",
          order: 4,
          estimatedReadTime: 14,
          difficulty: "intermediate",
          tags: ["error-handling", "validation"],
          contentPath: "/content/phase-3/error-handling.mdx",
        },
      ],
    },
    {
      id: "phase-4",
      number: 4,
      title: "Databases",
      description: "SQL, NoSQL, ORMs, and data modeling",
      icon: "database",
      estimatedDuration: "4 weeks",
      lessons: [
        {
          id: "lesson-4-1",
          slug: "database-fundamentals",
          title: "Database Fundamentals",
          description: "Relational vs NoSQL, when to use what",
          phaseId: "phase-4",
          order: 1,
          estimatedReadTime: 12,
          difficulty: "beginner",
          tags: ["database", "fundamentals"],
          contentPath: "/content/phase-4/database-fundamentals.mdx",
        },
        {
          id: "lesson-4-2",
          slug: "postgresql-deep-dive",
          title: "PostgreSQL Deep Dive",
          description: "Schema design, queries, joins, and indexing",
          phaseId: "phase-4",
          order: 2,
          estimatedReadTime: 20,
          difficulty: "intermediate",
          tags: ["postgresql", "sql"],
          contentPath: "/content/phase-4/postgresql.mdx",
        },
        {
          id: "lesson-4-3",
          slug: "mongodb-mongoose",
          title: "MongoDB & Mongoose",
          description: "Document databases and ODM patterns",
          phaseId: "phase-4",
          order: 3,
          estimatedReadTime: 16,
          difficulty: "intermediate",
          tags: ["mongodb", "nosql"],
          contentPath: "/content/phase-4/mongodb.mdx",
        },
        {
          id: "lesson-4-4",
          slug: "orm-prisma",
          title: "Prisma ORM",
          description: "Type-safe database access with Prisma",
          phaseId: "phase-4",
          order: 4,
          estimatedReadTime: 18,
          difficulty: "intermediate",
          tags: ["prisma", "orm"],
          contentPath: "/content/phase-4/prisma.mdx",
        },
      ],
    },
    {
      id: "phase-5",
      number: 5,
      title: "Authentication & Security",
      description: "JWT, OAuth, sessions, and security best practices",
      icon: "shield",
      estimatedDuration: "3 weeks",
      lessons: [
        {
          id: "lesson-5-1",
          slug: "auth-fundamentals",
          title: "Authentication Fundamentals",
          description: "Sessions, tokens, and auth strategies",
          phaseId: "phase-5",
          order: 1,
          estimatedReadTime: 14,
          difficulty: "intermediate",
          tags: ["auth", "security"],
          contentPath: "/content/phase-5/auth-fundamentals.mdx",
        },
        {
          id: "lesson-5-2",
          slug: "jwt-implementation",
          title: "JWT Implementation",
          description: "Creating, verifying, and refreshing JWT tokens",
          phaseId: "phase-5",
          order: 2,
          estimatedReadTime: 16,
          difficulty: "intermediate",
          tags: ["jwt", "tokens"],
          contentPath: "/content/phase-5/jwt.mdx",
        },
        {
          id: "lesson-5-3",
          slug: "oauth-social-auth",
          title: "OAuth & Social Auth",
          description: "Google, GitHub, and third-party authentication",
          phaseId: "phase-5",
          order: 3,
          estimatedReadTime: 18,
          difficulty: "advanced",
          tags: ["oauth", "social-auth"],
          contentPath: "/content/phase-5/oauth.mdx",
        },
      ],
    },
    {
      id: "phase-6",
      number: 6,
      title: "Advanced Backend Engineering",
      description: "Caching, message queues, microservices, and scaling",
      icon: "layers",
      estimatedDuration: "4 weeks",
      lessons: [
        {
          id: "lesson-6-1",
          slug: "caching-strategies",
          title: "Caching Strategies",
          description: "Redis, in-memory caching, and CDN patterns",
          phaseId: "phase-6",
          order: 1,
          estimatedReadTime: 16,
          difficulty: "advanced",
          tags: ["caching", "redis"],
          contentPath: "/content/phase-6/caching.mdx",
        },
        {
          id: "lesson-6-2",
          slug: "message-queues",
          title: "Message Queues",
          description: "RabbitMQ, Bull, and async job processing",
          phaseId: "phase-6",
          order: 2,
          estimatedReadTime: 18,
          difficulty: "advanced",
          tags: ["queues", "async"],
          contentPath: "/content/phase-6/message-queues.mdx",
        },
        {
          id: "lesson-6-3",
          slug: "microservices",
          title: "Microservices Architecture",
          description: "Service decomposition, communication, and patterns",
          phaseId: "phase-6",
          order: 3,
          estimatedReadTime: 22,
          difficulty: "advanced",
          tags: ["microservices", "architecture"],
          contentPath: "/content/phase-6/microservices.mdx",
        },
      ],
    },
    {
      id: "phase-7",
      number: 7,
      title: "DevOps & Deployment",
      description: "Docker, CI/CD, cloud platforms, and monitoring",
      icon: "cloud",
      estimatedDuration: "3 weeks",
      lessons: [
        {
          id: "lesson-7-1",
          slug: "docker-containers",
          title: "Docker & Containers",
          description: "Containerization, Dockerfiles, and Docker Compose",
          phaseId: "phase-7",
          order: 1,
          estimatedReadTime: 16,
          difficulty: "intermediate",
          tags: ["docker", "containers"],
          contentPath: "/content/phase-7/docker.mdx",
        },
        {
          id: "lesson-7-2",
          slug: "ci-cd-pipelines",
          title: "CI/CD Pipelines",
          description: "Automated testing, building, and deployment",
          phaseId: "phase-7",
          order: 2,
          estimatedReadTime: 14,
          difficulty: "intermediate",
          tags: ["ci-cd", "automation"],
          contentPath: "/content/phase-7/ci-cd.mdx",
        },
        {
          id: "lesson-7-3",
          slug: "cloud-deployment",
          title: "Cloud Deployment",
          description: "AWS, Railway, Render, and Vercel deployment",
          phaseId: "phase-7",
          order: 3,
          estimatedReadTime: 18,
          difficulty: "intermediate",
          tags: ["cloud", "deployment"],
          contentPath: "/content/phase-7/cloud-deployment.mdx",
        },
      ],
    },
    {
      id: "phase-8",
      number: 8,
      title: "Testing & Professional Practices",
      description: "Unit testing, integration testing, and engineering workflows",
      icon: "test-tube",
      estimatedDuration: "3 weeks",
      lessons: [
        {
          id: "lesson-8-1",
          slug: "testing-fundamentals",
          title: "Testing Fundamentals",
          description: "Why test, test types, and testing pyramid",
          phaseId: "phase-8",
          order: 1,
          estimatedReadTime: 10,
          difficulty: "intermediate",
          tags: ["testing", "fundamentals"],
          contentPath: "/content/phase-8/testing-fundamentals.mdx",
        },
        {
          id: "lesson-8-2",
          slug: "jest-unit-testing",
          title: "Jest & Unit Testing",
          description: "Writing unit tests with Jest",
          phaseId: "phase-8",
          order: 2,
          estimatedReadTime: 16,
          difficulty: "intermediate",
          tags: ["jest", "unit-testing"],
          contentPath: "/content/phase-8/jest-testing.mdx",
        },
        {
          id: "lesson-8-3",
          slug: "integration-testing",
          title: "Integration Testing",
          description: "Testing API endpoints and database interactions",
          phaseId: "phase-8",
          order: 3,
          estimatedReadTime: 18,
          difficulty: "advanced",
          tags: ["integration", "api-testing"],
          contentPath: "/content/phase-8/integration-testing.mdx",
        },
      ],
    },
    {
      id: "phase-9",
      number: 9,
      title: "Real-World Projects",
      description: "Build production-ready backend systems from scratch",
      icon: "rocket",
      estimatedDuration: "6 weeks",
      lessons: [
        {
          id: "lesson-9-1",
          slug: "project-todo-api",
          title: "Todo API",
          description: "Build a complete CRUD API with authentication",
          phaseId: "phase-9",
          order: 1,
          estimatedReadTime: 30,
          difficulty: "beginner",
          tags: ["project", "crud"],
          contentPath: "/content/phase-9/todo-api.mdx",
        },
        {
          id: "lesson-9-2",
          slug: "project-blog-api",
          title: "Blog API",
          description: "Multi-user blog platform with roles and permissions",
          phaseId: "phase-9",
          order: 2,
          estimatedReadTime: 35,
          difficulty: "intermediate",
          tags: ["project", "auth"],
          contentPath: "/content/phase-9/blog-api.mdx",
        },
        {
          id: "lesson-9-3",
          slug: "project-ecommerce",
          title: "E-Commerce Backend",
          description: "Product catalog, orders, payments, and inventory",
          phaseId: "phase-9",
          order: 3,
          estimatedReadTime: 45,
          difficulty: "advanced",
          tags: ["project", "payments"],
          contentPath: "/content/phase-9/ecommerce.mdx",
        },
      ],
    },
  ],
  totalLessons: 35,
  totalProjects: 7,
};

export const projectsData: Project[] = [
  {
    slug: "todo-api",
    title: "Todo API",
    description:
      "A RESTful CRUD API with JWT authentication, input validation, and PostgreSQL database.",
    difficulty: "beginner",
    techStack: ["Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    features: [
      "User registration and login",
      "Create, read, update, delete todos",
      "Mark todos as complete",
      "Filter and search todos",
      "JWT-based authentication",
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/auth/register", description: "Register new user" },
      { method: "POST", path: "/api/auth/login", description: "Login and get JWT token" },
      { method: "GET", path: "/api/todos", description: "Get all user todos" },
      { method: "POST", path: "/api/todos", description: "Create a new todo" },
      { method: "PUT", path: "/api/todos/:id", description: "Update a todo" },
      { method: "DELETE", path: "/api/todos/:id", description: "Delete a todo" },
    ],
    databaseSchema: "User (id, email, password) → Todo (id, title, completed, userId)",
    architecture: "Layered architecture: Routes → Controllers → Services → Database",
    folderStructure: `/src
  ├── /auth
  │   ├── auth.routes.ts
  │   ├── auth.controller.ts
  │   └── auth.middleware.ts
  ├── /todos
  │   ├── todo.routes.ts
  │   ├── todo.controller.ts
  │   └── todo.service.ts
  ├── /lib
  │   ├── prisma.ts
  │   └── jwt.ts
  └── index.ts`,
    deploymentGuide:
      "1. Set up PostgreSQL database on Supabase\n2. Configure environment variables\n3. Run Prisma migrations\n4. Deploy to Railway or Render\n5. Set up custom domain",
    scalingConsiderations: [
      "Add Redis caching for frequently accessed todos",
      "Implement pagination for large todo lists",
      "Rate limiting on auth endpoints",
    ],
    estimatedBuildTime: "3-5 days",
  },
  {
    slug: "blog-api",
    title: "Blog API",
    description:
      "Multi-user blog platform with role-based access, comments, and content management.",
    difficulty: "intermediate",
    techStack: ["Node.js", "Express", "PostgreSQL", "Prisma", "JWT", "Zod"],
    features: [
      "Role-based access (admin, writer, reader)",
      "CRUD for blog posts",
      "Comment system",
      "Tag and category management",
      "Image upload with Cloudinary",
      "Full-text search",
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/auth/register", description: "Register user" },
      { method: "GET", path: "/api/posts", description: "List all published posts" },
      { method: "POST", path: "/api/posts", description: "Create a new post" },
      { method: "GET", path: "/api/posts/:slug", description: "Get single post" },
      { method: "POST", path: "/api/posts/:id/comments", description: "Add comment" },
    ],
    databaseSchema:
      "User → Post → Comment\nUser → Tag (M:N)\nPost → Category",
    architecture: "Modular architecture with middleware pipeline and service layer",
    folderStructure: `/src
  ├── /modules
  │   ├── /auth
  │   ├── /posts
  │   ├── /comments
  │   └── /users
  ├── /middleware
  ├── /lib
  └── index.ts`,
    deploymentGuide:
      "Deploy with Docker Compose, set up PostgreSQL on managed service, configure Cloudinary for image storage.",
    scalingConsiderations: [
      "Full-text search with PostgreSQL tsvector",
      "CDN for static assets and images",
      "Database connection pooling",
    ],
    estimatedBuildTime: "5-7 days",
  },
  {
    slug: "auth-system",
    title: "Authentication System",
    description:
      "Production-grade auth with JWT, refresh tokens, OAuth, password reset, and email verification.",
    difficulty: "intermediate",
    techStack: ["Node.js", "Express", "PostgreSQL", "Redis", "JWT", "Nodemailer"],
    features: [
      "Email/password registration",
      "JWT access + refresh tokens",
      "Token rotation",
      "OAuth (Google, GitHub)",
      "Password reset flow",
      "Email verification",
      "Rate limiting",
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/auth/register", description: "Register" },
      { method: "POST", path: "/api/auth/login", description: "Login" },
      { method: "POST", path: "/api/auth/refresh", description: "Refresh token" },
      { method: "POST", path: "/api/auth/logout", description: "Logout" },
      { method: "POST", path: "/api/auth/forgot-password", description: "Request reset" },
      { method: "POST", path: "/api/auth/reset-password", description: "Reset password" },
    ],
    databaseSchema:
      "User (id, email, password, verified) ↔ RefreshToken (id, token, userId, expiresAt)",
    architecture: "Auth-centric microservice with Redis blacklist for token revocation",
    folderStructure: `/src
  ├── /auth
  │   ├── strategies/
  │   ├── guards/
  │   └── services/
  ├── /email
  ├── /lib
  └── index.ts`,
    deploymentGuide:
      "Use Redis for token storage, set up email service (Resend/SendGrid), deploy with HTTPS.",
    scalingConsiderations: [
      "Redis cluster for high availability",
      "Rate limiting per IP and per user",
      "Brute force protection",
    ],
    estimatedBuildTime: "5-7 days",
  },
  {
    slug: "ecommerce-backend",
    title: "E-Commerce Backend",
    description:
      "Full e-commerce API with products, cart, orders, Stripe payments, and inventory management.",
    difficulty: "advanced",
    techStack: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "Redis",
      "Zod",
    ],
    features: [
      "Product catalog with categories",
      "Shopping cart",
      "Order management",
      "Stripe payment integration",
      "Inventory tracking",
      "Admin dashboard API",
      "Webhook handling",
    ],
    apiEndpoints: [
      { method: "GET", path: "/api/products", description: "List products" },
      { method: "POST", path: "/api/cart", description: "Add to cart" },
      { method: "POST", path: "/api/orders", description: "Create order" },
      { method: "POST", path: "/api/payments/checkout", description: "Stripe checkout" },
      { method: "POST", path: "/api/webhooks/stripe", description: "Stripe webhook" },
    ],
    databaseSchema:
      "User → Product → OrderItem → Order\nCart ↔ CartItem ↔ Product\nPayment ↔ Order",
    architecture: "Domain-driven design with bounded contexts for catalog, orders, payments",
    folderStructure: `/src
  ├── /domains
  │   ├── /catalog
  │   ├── /cart
  │   ├── /orders
  │   └── /payments
  ├── /shared
  └── index.ts`,
    deploymentGuide:
      "Stripe requires HTTPS. Use managed PostgreSQL, set up Redis for cart sessions, deploy with webhook endpoints configured.",
    scalingConsiderations: [
      "Database read replicas for product catalog",
      "Queue for order processing",
      "Stripe idempotency keys for duplicate prevention",
    ],
    estimatedBuildTime: "10-14 days",
  },
  {
    slug: "realtime-chat",
    title: "Real-Time Chat App",
    description:
      "WebSocket-based chat with rooms, typing indicators, online presence, and message persistence.",
    difficulty: "advanced",
    techStack: ["Node.js", "Socket.IO", "PostgreSQL", "Redis", "JWT"],
    features: [
      "Real-time messaging",
      "Chat rooms",
      "Typing indicators",
      "Online/offline presence",
      "Message history",
      "File sharing",
      "Read receipts",
    ],
    apiEndpoints: [
      { method: "WS", path: "/socket.io", description: "WebSocket connection" },
      { method: "GET", path: "/api/messages/:roomId", description: "Get message history" },
      { method: "GET", path: "/api/rooms", description: "List rooms" },
    ],
    databaseSchema:
      "User ↔ Room (M:N)\nRoom → Message (id, content, userId, roomId, createdAt)",
    architecture: "Event-driven with Socket.IO adapter using Redis pub/sub for horizontal scaling",
    folderStructure: `/src
  ├── /sockets
  │   ├── handlers/
  │   └── middleware/
  ├── /api
  ├── /lib
  └── index.ts`,
    deploymentGuide:
      "WebSocket requires sticky sessions. Use Redis adapter for multi-instance scaling.",
    scalingConsiderations: [
      "Redis pub/sub for multi-server message broadcasting",
      "Message pagination for large chat histories",
      "Connection rate limiting",
    ],
    estimatedBuildTime: "7-10 days",
  },
  {
    slug: "school-management",
    title: "School Management Backend",
    description:
      "Multi-tenant system for managing students, courses, enrollments, grades, and schedules.",
    difficulty: "advanced",
    techStack: ["Node.js", "Express", "PostgreSQL", "Prisma", "Zod", "JWT"],
    features: [
      "Multi-tenant architecture",
      "Student and teacher management",
      "Course enrollment",
      "Grade tracking",
      "Schedule management",
      "Report generation",
    ],
    apiEndpoints: [
      { method: "GET", path: "/api/students", description: "List students" },
      { method: "POST", path: "/api/enrollments", description: "Enroll student" },
      { method: "GET", path: "/api/courses/:id/grades", description: "Get grades" },
      { method: "POST", path: "/api/grades", description: "Submit grade" },
    ],
    databaseSchema:
      "School → Student, Teacher\nCourse ↔ Student (enrollment)\nCourse → Grade",
    architecture: "Multi-tenant with row-level security and tenant isolation",
    folderStructure: `/src
  ├── /modules
  │   ├── /students
  │   ├── /courses
  │   ├── /enrollments
  │   └── /grades
  ├── /middleware
  └── index.ts`,
    deploymentGuide:
      "Use PostgreSQL row-level security for tenant isolation. Deploy with automated backups.",
    scalingConsiderations: [
      "Database partitioning by school/tenant",
      "Caching for frequently accessed schedules",
      "Batch operations for grade imports",
    ],
    estimatedBuildTime: "10-14 days",
  },
  {
    slug: "saas-architecture",
    title: "SaaS Architecture Project",
    description:
      "Complete SaaS backend with multi-tenancy, subscription billing, usage analytics, and admin tools.",
    difficulty: "advanced",
    techStack: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Stripe",
      "Redis",
      "Prisma",
      "Bull Queue",
    ],
    features: [
      "Multi-tenant organization model",
      "Stripe subscription billing",
      "Usage-based pricing",
      "Team management",
      "API key management",
      "Usage analytics dashboard",
      "Automated invoicing",
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/organizations", description: "Create org" },
      { method: "POST", path: "/api/billing/subscribe", description: "Start subscription" },
      { method: "GET", path: "/api/analytics/usage", description: "Get usage stats" },
      { method: "POST", path: "/api/api-keys", description: "Generate API key" },
    ],
    databaseSchema:
      "Organization → User, Subscription, APIKey\nOrganization → UsageEvent\nInvoice ↔ Subscription",
    architecture:
      "Multi-tenant SaaS with organization-scoped resources, event-driven billing, and analytics pipeline",
    folderStructure: `/src
  ├── /modules
  │   ├── /organizations
  │   ├── /billing
  │   ├── /analytics
  │   └── /api-keys
  ├── /shared
  │   ├── /middleware
  │   └── /utils
  └── index.ts`,
    deploymentGuide:
      "Use managed PostgreSQL with automated backups. Set up Stripe webhooks. Monitor with Sentry and Datadog.",
    scalingConsiderations: [
      "Horizontal scaling with stateless API servers",
      "Redis for session and rate limit storage",
      "Queue-based email and notification processing",
      "Database connection pooling with PgBouncer",
    ],
    estimatedBuildTime: "14-21 days",
  },
];

export const resourcesData: Resource[] = [
  {
    id: "res-1",
    title: "Node.js Documentation",
    description: "Official Node.js API reference and guides",
    url: "https://nodejs.org/docs",
    category: "Runtime",
    type: "documentation",
    icon: "server",
  },
  {
    id: "res-2",
    title: "Express.js Guide",
    description: "Official Express documentation and API reference",
    url: "https://expressjs.com",
    category: "Framework",
    type: "documentation",
    icon: "code",
  },
  {
    id: "res-3",
    title: "PostgreSQL Tutorial",
    description: "Comprehensive PostgreSQL tutorials",
    url: "https://www.postgresqltutorial.com",
    category: "Database",
    type: "course",
    icon: "database",
  },
  {
    id: "res-4",
    title: "JWT.io Debugger",
    description: "Debug and decode JWT tokens online",
    url: "https://jwt.io",
    category: "Security",
    type: "tool",
    icon: "shield",
  },
  {
    id: "res-5",
    title: "REST API Design Guide",
    description: "Best practices for designing RESTful APIs",
    url: "https://restfulapi.net",
    category: "API Design",
    type: "article",
    icon: "book-open",
  },
  {
    id: "res-6",
    title: "Docker Getting Started",
    description: "Official Docker tutorials and documentation",
    url: "https://docs.docker.com/get-started",
    category: "DevOps",
    type: "documentation",
    icon: "container",
  },
];

export function getAllLessons(): import("@/types").Lesson[] {
  return courseData.phases.flatMap((phase) => phase.lessons);
}

export function getLessonBySlug(slug: string): import("@/types").Lesson | undefined {
  return getAllLessons().find((lesson) => lesson.slug === slug);
}

export function getPhaseById(id: string): import("@/types").Phase | undefined {
  return courseData.phases.find((phase) => phase.id === id);
}

export function getLessonsByPhase(phaseId: string): import("@/types").Lesson[] {
  const phase = getPhaseById(phaseId);
  return phase?.lessons ?? [];
}

export function getNextLesson(currentSlug: string): import("@/types").Lesson | null {
  const lessons = getAllLessons();
  const currentIndex = lessons.findIndex((l) => l.slug === currentSlug);
  return currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;
}

export function getPrevLesson(currentSlug: string): import("@/types").Lesson | null {
  const lessons = getAllLessons();
  const currentIndex = lessons.findIndex((l) => l.slug === currentSlug);
  return currentIndex > 0 ? lessons[currentIndex - 1] : null;
}
