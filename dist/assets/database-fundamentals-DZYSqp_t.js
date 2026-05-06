import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(s){const n={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Database Fundamentals"
description: "Relational vs NoSQL, when to use what"
phase: "phase-4"
order: 1
estimatedReadTime: 12
difficulty: "beginner"
tags: ["database", "fundamentals"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand SQL vs NoSQL differences"}),`
`,e.jsx(n.li,{children:"Learn ACID properties"}),`
`,e.jsx(n.li,{children:"Understand the CAP theorem"}),`
`,e.jsx(n.li,{children:"Know when to use which database type"}),`
`,e.jsx(n.li,{children:"Learn basic data modeling"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"SQL vs NoSQL"}),`
`,e.jsxs(n.p,{children:["The first decision in any backend project: ",e.jsx(n.strong,{children:"relational (SQL)"})," or ",e.jsx(n.strong,{children:"non-relational (NoSQL)"}),"?"]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Aspect"}),e.jsx(n.th,{children:"SQL (Relational)"}),e.jsx(n.th,{children:"NoSQL (Document/Key-Value)"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Structure"})}),e.jsx(n.td,{children:"Fixed schema (tables)"}),e.jsx(n.td,{children:"Flexible schema (documents)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Query Language"})}),e.jsx(n.td,{children:"SQL (structured)"}),e.jsx(n.td,{children:"Varies (MQL, Cypher, etc.)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Scaling"})}),e.jsx(n.td,{children:"Vertical (bigger machine)"}),e.jsx(n.td,{children:"Horizontal (more machines)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Best For"})}),e.jsx(n.td,{children:"Complex relationships, transactions"}),e.jsx(n.td,{children:"Unstructured data, rapid iteration"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Examples"})}),e.jsx(n.td,{children:"PostgreSQL, MySQL, SQLite"}),e.jsx(n.td,{children:"MongoDB, Redis, Cassandra"})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Rule of Thumb"}),": Start with SQL (PostgreSQL) unless you have a specific reason not to. It's more versatile."]}),`
`]}),`
`,e.jsx(n.h2,{children:"ACID Properties"}),`
`,e.jsxs(n.p,{children:["SQL databases guarantee ",e.jsx(n.strong,{children:"ACID"})," transactions:"]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Letter"}),e.jsx(n.th,{children:"Property"}),e.jsx(n.th,{children:"What it means"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"A"})}),e.jsx(n.td,{children:"Atomicity"}),e.jsx(n.td,{children:"All or nothing — transaction either fully completes or fully rolls back"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"C"})}),e.jsx(n.td,{children:"Consistency"}),e.jsx(n.td,{children:"Data moves from one valid state to another"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"I"})}),e.jsx(n.td,{children:"Isolation"}),e.jsx(n.td,{children:"Concurrent transactions don't interfere with each other"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"D"})}),e.jsx(n.td,{children:"Durability"}),e.jsx(n.td,{children:"Once committed, data survives power loss/crashes"})]})]})]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Example: transferring money (atomic operation)
await db.transaction(async (trx) => {
  await trx.users.update(/* deduct from Alice */);
  await trx.users.update(/* add to Bob */);
  // If either fails, BOTH are rolled back — atomicity!
});
`})}),`
`,e.jsx(n.h2,{children:"The CAP Theorem"}),`
`,e.jsxs(n.p,{children:["Distributed databases can only guarantee ",e.jsx(n.strong,{children:"2 of 3"})," properties:"]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Property"}),e.jsx(n.th,{children:"Meaning"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"C"})}),e.jsx(n.td,{children:"Consistency (all nodes see same data)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"A"})}),e.jsx(n.td,{children:"Availability (every request gets a response)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"P"})}),e.jsx(n.td,{children:"Partition tolerance (system works despite network failures)"})]})]})]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`SQL databases:        CA (CP when partitions occur)
  └── Consistent + Available (no partitions)

NoSQL databases:
  ├── Cassandra:    AP (eventual consistency)
  ├── MongoDB:      CP (consistency over availability)
  └── Redis:        CP (in-memory, consistent)
`})}),`
`,e.jsx(n.h2,{children:"Relational Model Basics"}),`
`,e.jsx(n.h3,{children:"Tables, Rows, Columns"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sql",children:`-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Posts table (with foreign key)
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT
);
`})}),`
`,e.jsx(n.h3,{children:"Relationships"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Example"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"One-to-One"})}),e.jsx(n.td,{children:"User → Profile"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"One-to-Many"})}),e.jsx(n.td,{children:"User → Posts"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Many-to-Many"})}),e.jsx(n.td,{children:"Posts ↔ Tags (via junction table)"})]})]})]}),`
`,e.jsx(n.h2,{children:"Document Model Basics (NoSQL)"}),`
`,e.jsx(n.h3,{children:"Documents (JSON-like)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-json",children:`// A user document in MongoDB
{
  "_id": "507f1f77bcf86cd799439011",
  "email": "alice@example.com",
  "name": "Alice",
  "posts": [
    { "title": "Hello World", "content": "..." }
  ],
  "createdAt": "2024-01-01T00:00:00Z"
}
`})}),`
`,e.jsx(n.h3,{children:"Pros & Cons"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"✅ Pros"}),e.jsx(n.th,{children:"❌ Cons"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Flexible schema — add fields anytime"}),e.jsx(n.td,{children:"No JOINs (must embed or reference)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Fast reads/writes"}),e.jsx(n.td,{children:"Eventual consistency (sometimes)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"JSON-native (matches JS)"}),e.jsx(n.td,{children:"No transactions across documents (usually)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Great for prototyping"}),e.jsx(n.td,{children:"Harder to enforce data integrity"})]})]})]}),`
`,e.jsx(n.h2,{children:"When to Use Which?"}),`
`,e.jsx(n.h3,{children:"Use SQL (PostgreSQL) When:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Data has clear relationships"}),`
`,e.jsx(n.li,{children:"You need strong consistency (banking, e-commerce)"}),`
`,e.jsx(n.li,{children:"Schema is relatively stable"}),`
`,e.jsx(n.li,{children:"You need complex queries with JOINs"}),`
`]}),`
`,e.jsx(n.h3,{children:"Use NoSQL (MongoDB) When:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Rapid prototyping / changing requirements"}),`
`,e.jsx(n.li,{children:"Hierarchical data that fits in documents"}),`
`,e.jsx(n.li,{children:"Massive horizontal scaling needed"}),`
`,e.jsx(n.li,{children:"Schema flexibility is more important than consistency"}),`
`]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Modern Approach"}),": Many teams use ",e.jsx(n.strong,{children:"both"})," — PostgreSQL for transactional data, Redis for caching, maybe MongoDB for specific use cases."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"SQL (PostgreSQL)"})," = structured, relational, ACID-compliant"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"NoSQL (MongoDB)"})," = flexible, scalable, schema-less"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"ACID"})," = Atomicity, Consistency, Isolation, Durability"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"CAP"})," = Consistency, Availability, Partition tolerance (pick 2 of 3)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Start with PostreSQL"})," unless you have a specific reason not to"]}),`
`]})]})}function d(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}export{d as default};
