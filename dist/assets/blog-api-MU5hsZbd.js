import{j as e}from"./index-D3zHALln.js";import{u as i}from"./index-D4SotiqN.js";function r(s){const n={code:"code",h1:"h1",h2:"h2",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...s.components},{Callout:t}=n;return t||o("Callout"),e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Project: Blog API"
phase: 9
phaseName: "Capstone Projects"
lesson: 2
slug: "blog-api"
description: "Build a full-featured Blog API with Node.js, Express, PostgreSQL, authentication, comments, and advanced features like search and pagination."
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:'"Design relational database schema for blog platform"'}),`
`,e.jsx(n.li,{children:'"Implement JWT authentication and authorization"'}),`
`,e.jsx(n.li,{children:'"Build CRUD for posts, comments, and users"'}),`
`,e.jsx(n.li,{children:'"Add full-text search and pagination"'}),`
`,e.jsx(n.li,{children:'"Implement rate limiting and security middleware"'}),`
`,e.jsx(n.li,{children:`"Write comprehensive test suite"
keywords:`}),`
`,e.jsx(n.li,{children:'"blog api"'}),`
`,e.jsx(n.li,{children:'"jwt authentication"'}),`
`,e.jsx(n.li,{children:'"postgresql"'}),`
`,e.jsx(n.li,{children:'"relational schema"'}),`
`,e.jsx(n.li,{children:'"comments"'}),`
`,e.jsx(n.li,{children:'"project"'}),`
`,e.jsx(n.li,{children:'"express"'}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h1,{children:"Project: Blog API"}),`
`,e.jsx(n.p,{children:"Build a production-ready Blog API where users can create posts, comment on posts, and manage their profiles. This project demonstrates advanced backend concepts."}),`
`,e.jsx(n.h2,{children:"Project Overview"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`Blog API
├── Auth
│   ├── POST   /api/auth/register  → Register user
│   ├── POST   /api/auth/login     → Login user
│   └── POST   /api/auth/refresh   → Refresh token
├── Users
│   ├── GET    /api/users         → List users
│   ├── GET    /api/users/:id      → Get user profile
│   └── PUT    /api/users/:id      → Update profile
├── Posts
│   ├── POST   /api/posts         → Create post
│   ├── GET    /api/posts         → List posts (paginated, search)
│   ├── GET    /api/posts/:id      → Get single post
│   ├── PUT    /api/posts/:id      → Update post
│   ├── DELETE /api/posts/:id      → Delete post
│   └── GET    /api/posts/:id/comments → Get post comments
└── Comments
    ├── POST   /api/posts/:id/comments → Create comment
    ├── PUT    /api/comments/:id      → Update comment
    └── DELETE /api/comments/:id      → Delete comment
`})}),`
`,e.jsx(n.h2,{children:"Step 1: Database Schema"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sql",children:`-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  bio TEXT,
  avatar_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Posts table
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  excerpt VARCHAR(500),
  author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Comments table
CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_posts_author ON posts(author_id);
CREATE INDEX idx_posts_published ON posts(published);
CREATE INDEX idx_comments_post ON comments(post_id);
CREATE INDEX idx_comments_author ON comments(author_id);
`})}),`
`,e.jsx(n.h2,{children:"Step 2: Authentication Setup"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"src/auth/jwt.ts"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const JWT_SECRET = process.env.JWT_SECRET!;
const SALT_ROUNDS = 10;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(userId: number): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '1h' });
}

export function verifyToken(token: string): { userId: number } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: number };
  } catch {
    return null;
  }
}
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"src/middleware/auth.ts"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../auth/jwt';

export interface AuthRequest extends Request {
  userId?: number;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  const token = authHeader.split(' ')[1];
  const payload = verifyToken(token);
  
  if (!payload) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
  
  req.userId = payload.userId;
  next();
}
`})}),`
`,e.jsx(n.h2,{children:"Step 3: User Service"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"src/services/userService.ts"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`import pool from '../db';
import { hashPassword, comparePassword } from '../auth/jwt';

export interface User {
  id: number;
  username: string;
  email: string;
  bio?: string;
  avatar_url?: string;
  created_at: Date;
}

export async function registerUser(username: string, email: string, password: string): Promise<User> {
  const passwordHash = await hashPassword(password);
  
  const result = await pool.query(
    \`INSERT INTO users (username, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, username, email, bio, avatar_url, created_at\`,
    [username, email, passwordHash]
  );
  
  return result.rows[0];
}

export async function loginUser(email: string, password: string): Promise<User | null> {
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  
  const user = result.rows[0];
  if (!user) return null;
  
  const valid = await comparePassword(password, user.password_hash);
  if (!valid) return null;
  
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    bio: user.bio,
    avatar_url: user.avatar_url,
    created_at: user.created_at
  };
}

export async function getUserById(id: number): Promise<User | null> {
  const result = await pool.query(
    'SELECT id, username, email, bio, avatar_url, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}
`})}),`
`,e.jsx(n.h2,{children:"Step 4: Post Service with Search"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"src/services/postService.ts"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`import pool from '../db';

export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt?: string;
  author_id: number;
  author_username: string;
  published: boolean;
  published_at?: Date;
  created_at: Date;
}

export async function createPost(data: { title: string; content: string; author_id: number }): Promise<Post> {
  const excerpt = data.content.substring(0, 200) + '...';
  
  const result = await pool.query(
    \`INSERT INTO posts (title, content, excerpt, author_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *\`,
    [data.title, data.content, excerpt, data.author_id]
  );
  
  return result.rows[0];
}

export async function searchPosts(query: string, page = 1, limit = 10): Promise<Post[]> {
  const offset = (page - 1) * limit;
  
  const result = await pool.query(
    \`SELECT p.*, u.username as author_username
     FROM posts p
     JOIN users u ON p.author_id = u.id
     WHERE p.published = true AND (p.title ILIKE $1 OR p.content ILIKE $1)
     ORDER BY p.published_at DESC
     LIMIT $2 OFFSET $3\`,
    [\`%\${query}%\`, limit, offset]
  );
  
  return result.rows;
}

export async function getPostById(id: number): Promise<Post | null> {
  const result = await pool.query(
    \`SELECT p.*, u.username as author_username
     FROM posts p
     JOIN users u ON p.author_id = u.id
     WHERE p.id = $1\`,
    [id]
  );
  
  return result.rows[0] || null;
}

export async function updatePost(id: number, authorId: number, data: Partial<Post>): Promise<Post | null> {
  // Ensure user owns the post
  const post = await pool.query('SELECT * FROM posts WHERE id = $1 AND author_id = $2', [id, authorId]);
  if (post.rows.length === 0) return null;
  
  const fields = Object.keys(data).filter(key => data[key] !== undefined);
  if (fields.length === 0) return post.rows[0];
  
  const setClause = fields.map((field, i) => \`\${field} = $\${i + 1}\`).join(', ');
  const values = fields.map(field => data[field]);
  
  const result = await pool.query(
    \`UPDATE posts SET \${setClause}, updated_at = CURRENT_TIMESTAMP
     WHERE id = $\${fields.length + 1} AND author_id = $\${fields.length + 2}
     RETURNING *\`,
    [...values, id, authorId]
  );
  
  return result.rows[0] || null;
}
`})}),`
`,e.jsx(n.h2,{children:"Step 5: Rate Limiting Middleware"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"src/middleware/rateLimit.ts"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`const requestCounts = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(maxRequests = 100, windowMs = 15 * 60 * 1000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    
    const record = requestCounts.get(ip);
    
    if (!record || now > record.resetTime) {
      // New window
      requestCounts.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }
    
    if (record.count >= maxRequests) {
      return res.status(429).json({ error: 'Too many requests' });
    }
    
    record.count++;
    next();
  };
}
`})}),`
`,e.jsx(n.h2,{children:"Step 6: Testing"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`// tests/auth.test.ts
describe('Authentication', () => {
  test('registers user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      })
      .expect(201);
    
    expect(response.body).toHaveProperty('id');
    expect(response.body.email).toBe('test@example.com');
  });

  test('login with valid credentials', async () => {
    // Register first
    await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser2',
        email: 'test2@example.com',
        password: 'password123'
      });
    
    // Login
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test2@example.com',
        password: 'password123'
      })
      .expect(200);
    
    expect(response.body).toHaveProperty('token');
    expect(response.body).toHaveProperty('user');
  });

  test('rejects invalid credentials', async () => {
    await request(app)
      .post('/api/auth/login')
      .send({
        email: 'nonexistent@example.com',
        password: 'wrong'
      })
      .expect(401);
  });
});
`})}),`
`,e.jsx(t,{type:"warning",children:e.jsx(n.p,{children:"In production, use Redis for rate limiting instead of in-memory storage. In-memory doesn't work with multiple server instances."})}),`
`,e.jsx(n.h2,{children:"Advanced Features to Add"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Post Categories/Tags"}),": Many-to-many relationship"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Like/Bookmark System"}),": Users can like and bookmark posts"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Image Upload"}),": Upload images for posts"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Email Notifications"}),": Notify on new comments"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"API Documentation"}),": Generate OpenAPI/Swagger docs"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Caching"}),": Cache popular posts with Redis"]}),`
`]}),`
`,e.jsx(n.h2,{children:"Exercise: Implement Comment System"}),`
`,e.jsx(n.p,{children:"Build the comment system for the blog:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Create comment routes (POST, PUT, DELETE)"}),`
`,e.jsx(n.li,{children:"Add authorization (users can only edit/delete their own comments)"}),`
`,e.jsx(n.li,{children:"Nest comments (replies to comments)"}),`
`,e.jsx(n.li,{children:"Add pagination to comments"}),`
`,e.jsx(n.li,{children:"Write tests for comment endpoints"}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsx(n.p,{children:"You've built a full-featured Blog API with:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"JWT authentication"}),`
`,e.jsx(n.li,{children:"Relational database design"}),`
`,e.jsx(n.li,{children:"CRUD operations with ownership checks"}),`
`,e.jsx(n.li,{children:"Full-text search"}),`
`,e.jsx(n.li,{children:"Rate limiting"}),`
`,e.jsx(n.li,{children:"Comprehensive testing"}),`
`]}),`
`,e.jsx(n.p,{children:"This project demonstrates advanced backend skills. You're now ready to build production-grade APIs!"})]})}function l(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}function o(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{l as default};
