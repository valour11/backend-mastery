import{j as n}from"./index-D3zHALln.js";import{u as i}from"./index-D4SotiqN.js";function a(s){const e={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.hr,{}),`
`,n.jsx(e.p,{children:`title: "Prisma ORM"
description: "Type-safe database access with Prisma"
phase: "phase-4"
order: 4
estimatedReadTime: 18
difficulty: "intermediate"
tags: ["prisma", "orm"]
objectives:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Understand what Prisma is and why to use it"}),`
`,n.jsx(e.li,{children:"Define schemas with Prisma Schema Language"}),`
`,n.jsx(e.li,{children:"Run migrations safely"}),`
`,n.jsx(e.li,{children:"Query data with type-safe Prisma Client"}),`
`,n.jsx(e.li,{children:"Handle relations and transactions"}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{children:"What is Prisma?"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Prisma"})," is a next-generation ORM for Node.js and TypeScript. It provides:"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Type-safe queries"})," — autocomplete for your database"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Schema as source of truth"})," — single file defines your data model"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Automated migrations"})," — track schema changes over time"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Supports multiple databases"})," — PostgreSQL, MySQL, SQLite, MongoDB"]}),`
`]}),`
`,n.jsxs(e.blockquote,{children:[`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Why Prisma?"})," It catches query errors at compile-time, not runtime. Your IDE autocompletes database queries!"]}),`
`]}),`
`,n.jsx(e.h2,{children:"Prisma Schema"}),`
`,n.jsxs(e.p,{children:["Define your data model in ",n.jsx(e.code,{children:"schema.prisma"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-prisma",children:`// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  password  String
  isAdmin   Boolean  @default(false)
  posts     Post[]    // Relation: one user has many posts
  createdAt DateTime @default(now())

  @@map("users")  // Table name in DB
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?  // Optional field (nullable)
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
  createdAt DateTime @default(now())

  @@map("posts")
}
`})}),`
`,n.jsx(e.h2,{children:"Migrations"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Install Prisma
npm install prisma --save-dev
npm install @prisma/client

# Initialize Prisma in your project
npx prisma init

# After editing schema.prisma, create a migration
npx prisma migrate dev --name init

# Apply pending migrations in production
npx prisma migrate deploy

# Open Prisma Studio (GUI for your database)
npx prisma studio
`})}),`
`,n.jsx(e.h2,{children:"Prisma Client Queries"}),`
`,n.jsx(e.h3,{children:"CREATE"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Create a single user
const user = await prisma.user.create({
  data: {
    email: "alice@example.com",
    name: "Alice",
    password: "hashed_password"
  }
});

// Create with nested relation
const post = await prisma.post.create({
  data: {
    title: "Hello World",
    content: "First post!",
    author: {
      connect: { email: "alice@example.com" }  // Connect to existing user
    }
  }
});
`})}),`
`,n.jsx(e.h3,{children:"READ"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Find all users
const users = await prisma.user.findMany();

// Find with filter
const adminUsers = await prisma.user.findMany({
  where: { isAdmin: true }
});

// Find unique (by unique field)
const user = await prisma.user.findUnique({
  where: { email: "alice@example.com" },
  include: { posts: true }  // Include related posts
});

// Pagination
const posts = await prisma.post.findMany({
  skip: 20,    // Offset
  take: 10,    // Limit
  orderBy: { createdAt: "desc" }
});
`})}),`
`,n.jsx(e.h3,{children:"UPDATE"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Update a single record
const updatedUser = await prisma.user.update({
  where: { email: "alice@example.com" },
  data: { name: "Alice Smith" }
});

// Update many records
const result = await prisma.post.updateMany({
  where: { published: false },
  data: { published: true }
});
`})}),`
`,n.jsx(e.h3,{children:"DELETE"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Delete one
await prisma.user.delete({
  where: { email: "alice@example.com" }
});

// Delete many
await prisma.post.deleteMany({
  where: { published: false }
});
`})}),`
`,n.jsx(e.h2,{children:"Transactions"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Atomic transaction (all or nothing)
const result = await prisma.$transaction(async (tx) => {
  const user = await tx.user.create({
    data: { email: "bob@example.com", name: "Bob" }
  });

  await tx.post.create({
    data: { title: "Bob's First Post", authorId: user.id }
  });

  return user;  // If either fails, both are rolled back
});
`})}),`
`,n.jsx(e.h2,{children:"Relations"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// One-to-Many: User → Posts
const userWithPosts = await prisma.user.findUnique({
  where: { id: 1 },
  include: { posts: true }  // Eager load
});

// Many-to-Many: Posts ↔ Tags
model Post {
  id    Int    @id @default(autoincrement())
  tags  Tag[]  // Relation
}

model Tag {
  id    Int    @id @default(autoincrement())
  posts Post[]  // Relation
}

// Create with many-to-many
await prisma.post.create({
  data: {
    title: "My Post",
    tags: {
      connect: [
        { name: "javascript" },
        { name: "nodejs" }
      ]
    }
  }
});
`})}),`
`,n.jsx(e.h2,{children:"Summary"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Prisma"})," = type-safe ORM for Node.js/TypeScript"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Schema file"})," (",n.jsx(e.code,{children:"schema.prisma"}),") defines your data model"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Migrations"})," track schema changes: ",n.jsx(e.code,{children:"npx prisma migrate dev"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Prisma Client"})," provides autocompleted, type-safe queries"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Transactions"})," with ",n.jsx(e.code,{children:"prisma.$transaction()"})," for atomic operations"]}),`
`]})]})}function l(s={}){const{wrapper:e}={...i(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(a,{...s})}):a(s)}export{l as default};
