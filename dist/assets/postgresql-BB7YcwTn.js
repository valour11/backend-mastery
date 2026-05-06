import{j as e}from"./index-D3zHALln.js";import{u as r}from"./index-D4SotiqN.js";function i(n){const s={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s.hr,{}),`
`,e.jsx(s.p,{children:`title: "PostgreSQL Deep Dive"
description: "Schema design, queries, joins, and indexing"
phase: "phase-4"
order: 2
estimatedReadTime: 20
difficulty: "intermediate"
tags: ["postgresql", "sql"]
objectives:`}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Design schemas with proper data types"}),`
`,e.jsx(s.li,{children:"Write CRUD queries (CREATE/SELECT/UPDATE/DELETE)"}),`
`,e.jsx(s.li,{children:"Use JOINs (INNER/LEFT/RIGHT)"}),`
`,e.jsx(s.li,{children:"Create and understand indexes"}),`
`,e.jsx(s.li,{children:"Run migrations"}),`
`]}),`
`,e.jsx(s.hr,{}),`
`,e.jsx(s.h2,{children:"Why PostgreSQL?"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"PostgreSQL"})," is the world's most advanced open-source relational database. It has:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Full ACID compliance"}),`
`,e.jsx(s.li,{children:"JSON support (hybrid relational + document)"}),`
`,e.jsx(s.li,{children:"Advanced indexing (GIN, GiST, BRIN)"}),`
`,e.jsx(s.li,{children:"Extensions (PostGIS for geo, timescaledb for time-series)"}),`
`]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Did you know?"}),' Postgres handles JSON so well that many use it as a "NoSQL" database too!']}),`
`]}),`
`,e.jsx(s.h2,{children:"Data Types"}),`
`,e.jsx(s.p,{children:"Choosing the right type matters for performance and integrity:"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Type"}),e.jsx(s.th,{children:"Use for"}),e.jsx(s.th,{children:"Example"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"VARCHAR(n)"})}),e.jsx(s.td,{children:"Short text with limit"}),e.jsx(s.td,{children:"emails, names"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"TEXT"})}),e.jsx(s.td,{children:"Long text (unlimited)"}),e.jsx(s.td,{children:"blog posts, descriptions"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"INTEGER"})}),e.jsx(s.td,{children:"Whole numbers"}),e.jsx(s.td,{children:"age, count"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"BIGINT"})}),e.jsx(s.td,{children:"Large whole numbers"}),e.jsx(s.td,{children:"timestamps, big counters"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"SERIAL"})}),e.jsx(s.td,{children:"Auto-incrementing integer"}),e.jsx(s.td,{children:"primary keys"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"BOOLEAN"})}),e.jsx(s.td,{children:"True/false"}),e.jsx(s.td,{children:"is_active, is_admin"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"TIMESTAMP"})}),e.jsx(s.td,{children:"Date + time"}),e.jsx(s.td,{children:"created_at, updated_at"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"JSONB"})}),e.jsx(s.td,{children:"JSON data (indexable)"}),e.jsx(s.td,{children:"metadata, settings"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"UUID"})}),e.jsx(s.td,{children:"Universally unique ID"}),e.jsx(s.td,{children:"distributed systems"})]})]})]}),`
`,e.jsx(s.h2,{children:"Schema Design"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create posts table with foreign key
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Junction table for many-to-many (posts ↔ tags)
CREATE TABLE post_tags (
  post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
  tag_id INTEGER REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);
`})}),`
`,e.jsx(s.h2,{children:"CRUD Operations"}),`
`,e.jsx(s.h3,{children:"CREATE (INSERT)"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Insert a single row
INSERT INTO users (email, password_hash, name)
VALUES ('alice@example.com', 'hashed_password', 'Alice')
RETURNING *;  -- Returns the inserted row

-- Insert multiple rows
INSERT INTO posts (user_id, title, content)
VALUES
  (1, 'Hello World', 'First post content'),
  (1, 'Second Post', 'Another great post');
`})}),`
`,e.jsx(s.h3,{children:"READ (SELECT)"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Get all users
SELECT * FROM users;

-- Get specific columns
SELECT id, email, name FROM users WHERE is_admin = true;

-- With conditions
SELECT * FROM posts WHERE user_id = 1 AND published = true;

-- With LIMIT and OFFSET (pagination)
SELECT * FROM posts ORDER BY created_at DESC LIMIT 10 OFFSET 20;
`})}),`
`,e.jsx(s.h3,{children:"UPDATE"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Update specific rows
UPDATE users SET name = 'Alice Smith' WHERE email = 'alice@example.com';

-- Update with RETURNING
UPDATE posts SET published = true, updated_at = CURRENT_TIMESTAMP
WHERE id = 123
RETURNING *;
`})}),`
`,e.jsx(s.h3,{children:"DELETE"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Delete specific rows
DELETE FROM posts WHERE id = 123;

-- Delete all (dangerous!)
DELETE FROM posts;  -- ❌ Never without WHERE!
`})}),`
`,e.jsx(s.h2,{children:"JOINs"}),`
`,e.jsx(s.h3,{children:"INNER JOIN (only matching rows)"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Get posts with author name
SELECT posts.title, users.name as author
FROM posts
INNER JOIN users ON posts.user_id = users.id;
`})}),`
`,e.jsx(s.h3,{children:"LEFT JOIN (all left rows, NULL for right if no match)"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Get all users and their posts (including users with no posts)
SELECT users.name, posts.title
FROM users
LEFT JOIN posts ON users.id = posts.user_id;
`})}),`
`,e.jsx(s.h2,{children:"Indexes"}),`
`,e.jsx(s.p,{children:"Indexes make queries faster but slow down writes slightly:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Simple index
CREATE INDEX idx_users_email ON users(email);

-- Unique index (enforces uniqueness)
CREATE UNIQUE INDEX idx_users_email_unique ON users(email);

-- Composite index (multiple columns)
CREATE INDEX idx_posts_user_published ON posts(user_id, published);

-- JSONB index (for querying JSON fields)
CREATE INDEX idx_users_metadata ON users USING GIN (metadata);
`})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"When to index"}),e.jsx(s.th,{children:"Examples"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Foreign keys"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"user_id"})," in posts table"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Columns in WHERE"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"email"})," in login queries"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Columns in ORDER BY"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"created_at"})," for sorting"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"JSONB fields"})}),e.jsx(s.td,{children:"Metadata searches"})]})]})]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Warning"}),": Don't over-index! Each index slows down INSERT/UPDATE/DELETE."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Migrations"}),`
`,e.jsx(s.p,{children:"Migrations track database schema changes over time:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`# With Prisma (recommended)
npx prisma migrate dev --name add_users_table

# With node-pg-migrate
npm install node-pg-migrate
npx migrate create add_users_table
`})}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sql",children:`-- Example migration file: 001_add_users.sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL
);

-- Down migration (how to undo)
DROP TABLE users;
`})}),`
`,e.jsx(s.h2,{children:"Summary"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"PostgreSQL"})," = advanced, ACID-compliant, supports JSON"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Choose correct data types"})," for performance and integrity"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"JOINs"})," combine data from multiple tables (INNER/LEFT/RIGHT)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Indexes"})," speed up reads but slow down writes"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Migrations"})," track schema changes over time"]}),`
`]})]})}function l(n={}){const{wrapper:s}={...r(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(i,{...n})}):i(n)}export{l as default};
