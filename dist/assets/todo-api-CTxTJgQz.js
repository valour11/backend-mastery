import{j as n}from"./index-D3zHALln.js";import{u as s}from"./index-D4SotiqN.js";function r(t){const e={code:"code",h1:"h1",h2:"h2",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...s(),...t.components},{Callout:o}=e;return o||i("Callout"),n.jsxs(n.Fragment,{children:[n.jsx(e.hr,{}),`
`,n.jsx(e.p,{children:`title: "Project: Todo API"
phase: 9
phaseName: "Capstone Projects"
lesson: 1
slug: "todo-api"
description: "Build a complete RESTful Todo API with Node.js, Express, and PostgreSQL. Implements CRUD operations, validation, error handling, and testing."
objectives:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:'"Set up Express.js project with TypeScript"'}),`
`,n.jsx(e.li,{children:'"Design PostgreSQL database schema for todos"'}),`
`,n.jsx(e.li,{children:'"Implement CRUD endpoints (Create, Read, Update, Delete)"'}),`
`,n.jsx(e.li,{children:'"Add input validation and error handling"'}),`
`,n.jsx(e.li,{children:'"Implement pagination and filtering"'}),`
`,n.jsx(e.li,{children:`"Write integration tests with Supertest"
keywords:`}),`
`,n.jsx(e.li,{children:'"todo api"'}),`
`,n.jsx(e.li,{children:'"express"'}),`
`,n.jsx(e.li,{children:'"postgresql"'}),`
`,n.jsx(e.li,{children:'"crud"'}),`
`,n.jsx(e.li,{children:'"rest api"'}),`
`,n.jsx(e.li,{children:'"project"'}),`
`,n.jsx(e.li,{children:'"typescript"'}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h1,{children:"Project: Todo API"}),`
`,n.jsx(e.p,{children:"Build a production-ready Todo API that allows users to manage their todo items. This project consolidates concepts from all previous phases."}),`
`,n.jsx(e.h2,{children:"Project Overview"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{children:`Todo API
├── POST   /api/todos       → Create todo
├── GET    /api/todos       → List todos (paginated)
├── GET    /api/todos/:id   → Get single todo
├── PUT    /api/todos/:id   → Update todo
├── DELETE /api/todos/:id   → Delete todo
└── PATCH  /api/todos/:id/complete → Toggle completion
`})}),`
`,n.jsx(e.h2,{children:"Prerequisites"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Node.js 20+"}),`
`,n.jsx(e.li,{children:"PostgreSQL 16+"}),`
`,n.jsx(e.li,{children:"npm/pnpm"}),`
`,n.jsx(e.li,{children:"Postman or curl for testing"}),`
`]}),`
`,n.jsx(e.h2,{children:"Step 1: Project Setup"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Create project directory
mkdir todo-api && cd todo-api
npm init -y

# Install dependencies
npm install express pg cors dotenv zod
npm install -D typescript @types/express @types/pg @types/cors tsx jest supertest @types/jest

# Initialize TypeScript
npx tsc --init
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"tsconfig.json"})," (key settings):"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-json",children:`{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true
  }
}
`})}),`
`,n.jsx(e.h2,{children:"Step 2: Database Schema"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-sql",children:`-- todos table
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_todos_completed ON todos(completed);
CREATE INDEX idx_todos_priority ON todos(priority);
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/db.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
});

export default pool;
`})}),`
`,n.jsx(e.h2,{children:"Step 3: Validation with Zod"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/validation/todoSchema.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import { z } from 'zod';

export const createTodoSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().max(1000).optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  due_date: z.string().date().optional()
});

export const updateTodoSchema = createTodoSchema.partial().omit({ title: true });
`})}),`
`,n.jsx(e.h2,{children:"Step 4: Todo Service"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/services/todoService.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import pool from '../db';

export interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority: string;
  due_date?: string;
  created_at: Date;
  updated_at: Date;
}

export async function createTodo(data: Omit<Todo, 'id' | 'created_at' | 'updated_at'>): Promise<Todo> {
  const result = await pool.query(
    \`INSERT INTO todos (title, description, completed, priority, due_date)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *\`,
    [data.title, data.description, data.completed, data.priority, data.due_date]
  );
  return result.rows[0];
}

export async function getTodos(page = 1, limit = 10, completed?: boolean): Promise<Todo[]> {
  const offset = (page - 1) * limit;
  let query = 'SELECT * FROM todos WHERE 1=1';
  const params: any[] = [];
  
  if (completed !== undefined) {
    params.push(completed);
    query += \` AND completed = $\${params.length}\`;
  }
  
  query += \` ORDER BY created_at DESC LIMIT $\${params.length + 1} OFFSET $\${params.length + 2}\`;
  params.push(limit, offset);
  
  const result = await pool.query(query, params);
  return result.rows;
}

export async function getTodoById(id: number): Promise<Todo | null> {
  const result = await pool.query('SELECT * FROM todos WHERE id = $1', [id]);
  return result.rows[0] || null;
}

export async function updateTodo(id: number, data: Partial<Todo>): Promise<Todo | null> {
  const fields = Object.keys(data).filter(key => data[key] !== undefined);
  if (fields.length === 0) return null;
  
  const setClause = fields.map((field, i) => \`\${field} = $\${i + 1}\`).join(', ');
  const values = fields.map(field => data[field]);
  
  const result = await pool.query(
    \`UPDATE todos SET \${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = $\${fields.length + 1} RETURNING *\`,
    [...values, id]
  );
  return result.rows[0] || null;
}

export async function deleteTodo(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM todos WHERE id = $1', [id]);
  return result.rowCount > 0;
}
`})}),`
`,n.jsx(e.h2,{children:"Step 5: Express Routes"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/routes/todoRoutes.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import express from 'express';
import { createTodoSchema, updateTodoSchema } from '../validation/todoSchema';
import * as todoService from '../services/todoService';

const router = express.Router();

// Create todo
router.post('/', async (req, res, next) => {
  try {
    const validated = createTodoSchema.parse(req.body);
    const todo = await todoService.createTodo(validated);
    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
});

// List todos with pagination
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const completed = req.query.completed === 'true' ? true : req.query.completed === 'false' ? false : undefined;
    
    const todos = await todoService.getTodos(page, limit, completed);
    res.json({
      data: todos,
      page,
      limit,
      total: todos.length // Simplified; in real app, get total count
    });
  } catch (error) {
    next(error);
  }
});

// Get single todo
router.get('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const todo = await todoService.getTodoById(id);
    
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (error) {
    next(error);
  }
});

// Update todo
router.put('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const validated = updateTodoSchema.parse(req.body);
    const todo = await todoService.updateTodo(id, validated);
    
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (error) {
    next(error);
  }
});

// Delete todo
router.delete('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = await todoService.deleteTodo(id);
    
    if (!deleted) return res.status(404).json({ error: 'Todo not found' });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Toggle completion
router.patch('/:id/complete', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const todo = await todoService.getTodoById(id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    
    const updated = await todoService.updateTodo(id, { completed: !todo.completed });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

export default router;
`})}),`
`,n.jsx(e.h2,{children:"Step 6: Error Handling Middleware"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/middleware/errorHandler.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors
    });
  }
  
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
}
`})}),`
`,n.jsx(e.h2,{children:"Step 7: Main Application"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/app.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import express from 'express';
import cors from 'cors';
import todoRoutes from './routes/todoRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/todos', todoRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

// Error handler (must be last middleware)
app.use(errorHandler);

export default app;
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/server.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import app from './app';
import pool from './db';

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  server.close(() => {
    pool.end();
    console.log('Server closed');
  });
});
`})}),`
`,n.jsx(e.h2,{children:"Step 8: Integration Tests"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"src/__tests__/todoApi.test.ts"}),":"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typescript",children:`import request from 'supertest';
import app from '../app';
import pool from '../db';

beforeAll(async () => {
  // Create tables
  await pool.query(\`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      completed BOOLEAN DEFAULT false,
      priority VARCHAR(20) DEFAULT 'medium',
      due_date DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  \`);
});

afterEach(async () => {
  await pool.query('DELETE FROM todos');
});

afterAll(async () => {
  await pool.query('DROP TABLE IF EXISTS todos');
  await pool.end();
});

describe('Todo API', () => {
  test('POST /api/todos creates a todo', async () => {
    const response = await request(app)
      .post('/api/todos')
      .send({
        title: 'Learn Backend',
        description: 'Complete the course',
        priority: 'high'
      })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe('Learn Backend');
    expect(response.body.completed).toBe(false);
  });

  test('GET /api/todos returns list', async () => {
    // Create sample data
    await request(app).post('/api/todos').send({ title: 'Todo 1' });
    await request(app).post('/api/todos').send({ title: 'Todo 2' });

    const response = await request(app)
      .get('/api/todos')
      .expect(200);

    expect(response.body.data).toHaveLength(2);
  });

  test('GET /api/todos/:id returns single todo', async () => {
    const createResponse = await request(app)
      .post('/api/todos')
      .send({ title: 'Test Todo' });

    const response = await request(app)
      .get(\`/api/todos/\${createResponse.body.id}\`)
      .expect(200);

    expect(response.body.title).toBe('Test Todo');
  });

  test('PUT /api/todos/:id updates todo', async () => {
    const createResponse = await request(app)
      .post('/api/todos')
      .send({ title: 'Original' });

    const response = await request(app)
      .put(\`/api/todos/\${createResponse.body.id}\`)
      .send({ title: 'Updated', completed: true })
      .expect(200);

    expect(response.body.title).toBe('Updated');
    expect(response.body.completed).toBe(true);
  });

  test('DELETE /api/todos/:id deletes todo', async () => {
    const createResponse = await request(app)
      .post('/api/todos')
      .send({ title: 'To Delete' });

    await request(app)
      .delete(\`/api/todos/\${createResponse.body.id}\`)
      .expect(204);

    await request(app)
      .get(\`/api/todos/\${createResponse.body.id}\`)
      .expect(404);
  });
});
`})}),`
`,n.jsx(e.h2,{children:"Step 9: Testing"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`# Run tests
npx jest

# Run with coverage
npx jest --coverage
`})}),`
`,n.jsx(o,{type:"tip",children:n.jsx(e.p,{children:"This is a capstone project. Try adding features: user authentication, categories, due date reminders, or WebSocket real-time updates."})}),`
`,n.jsx(e.h2,{children:"Exercise: Extend the Todo API"}),`
`,n.jsx(e.p,{children:"Add these features to your Todo API:"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"User Authentication"}),": Only authenticated users can manage their own todos"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Categories"}),": Allow todos to belong to categories"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Search"}),": Add search functionality by title/description"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Sorting"}),": Allow sorting by due date, priority, or creation date"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Rate Limiting"}),": Add rate limiting middleware"]}),`
`]}),`
`,n.jsx(e.h2,{children:"Summary"}),`
`,n.jsx(e.p,{children:"You've built a complete RESTful Todo API with:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"PostgreSQL database integration"}),`
`,n.jsx(e.li,{children:"CRUD operations with validation"}),`
`,n.jsx(e.li,{children:"Pagination and filtering"}),`
`,n.jsx(e.li,{children:"Proper error handling"}),`
`,n.jsx(e.li,{children:"Integration tests"}),`
`]}),`
`,n.jsx(e.p,{children:"This project demonstrates your mastery of backend development concepts from all 9 phases. Great work!"})]})}function p(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(r,{...t})}):r(t)}function i(t,e){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{p as default};
