import{j as e}from"./index-D3zHALln.js";import{u as r}from"./index-D4SotiqN.js";function a(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...t.components},{Callout:s}=n;return s||i("Callout"),e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Integration Testing"
phase: 8
phaseName: "Testing & Quality"
lesson: 3
slug: "integration-testing"
description: "Master integration testing for backend applications. Learn to test API endpoints, database interactions, external services, and full request/response cycles."
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:'"Understand integration testing vs unit testing"'}),`
`,e.jsx(n.li,{children:'"Set up test database for integration tests"'}),`
`,e.jsx(n.li,{children:'"Test API endpoints with real database"'}),`
`,e.jsx(n.li,{children:'"Test authentication and authorization flows"'}),`
`,e.jsx(n.li,{children:'"Handle test data setup and cleanup"'}),`
`,e.jsx(n.li,{children:`"Test external service integrations"
keywords:`}),`
`,e.jsx(n.li,{children:'"integration testing"'}),`
`,e.jsx(n.li,{children:'"supertest"'}),`
`,e.jsx(n.li,{children:'"test database"'}),`
`,e.jsx(n.li,{children:'"api testing"'}),`
`,e.jsx(n.li,{children:'"database testing"'}),`
`,e.jsx(n.li,{children:'"end to end"'}),`
`,e.jsx(n.li,{children:'"test setup"'}),`
`,e.jsx(n.li,{children:'"teardown"'}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h1,{children:"Integration Testing"}),`
`,e.jsx(n.p,{children:"Integration tests verify that different parts of your application work together correctly. Unlike unit tests that isolate individual components, integration tests exercise the interactions between components."}),`
`,e.jsx(n.h2,{children:"Integration Testing vs Unit Testing"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Aspect"}),e.jsx(n.th,{children:"Unit Testing"}),e.jsx(n.th,{children:"Integration Testing"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Scope"})}),e.jsx(n.td,{children:"Single function/class"}),e.jsx(n.td,{children:"Multiple components"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Dependencies"})}),e.jsx(n.td,{children:"Mocked/faked"}),e.jsx(n.td,{children:"Real (or test doubles)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Speed"})}),e.jsx(n.td,{children:"Very fast"}),e.jsx(n.td,{children:"Slower"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Setup"})}),e.jsx(n.td,{children:"Minimal"}),e.jsx(n.td,{children:"More complex"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Confidence"})}),e.jsx(n.td,{children:"Low (isolated)"}),e.jsx(n.td,{children:"High (real interactions)"})]})]})]}),`
`,e.jsx(s,{type:"info",children:e.jsx(n.p,{children:"Integration tests catch issues that unit tests miss: database queries, API contracts, middleware chains, and service interactions."})}),`
`,e.jsx(n.h2,{children:"Setting Up Integration Tests"}),`
`,e.jsx(n.h3,{children:"Test Database Configuration"}),`
`,e.jsx(n.p,{children:"Use a separate database for testing to avoid polluting development data."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// config.js
const config = {
  development: {
    database: 'myapp_dev',
    host: 'localhost'
  },
  test: {
    database: 'myapp_test',
    host: 'localhost'
  }
};

module.exports = config[process.env.NODE_ENV || 'development'];
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// test/setup.js
const { Pool } = require('pg');

const testPool = new Pool({
  database: 'myapp_test',
  host: 'localhost',
  user: 'postgres',
  password: 'password'
});

// Create tables before all tests
beforeAll(async () => {
  await testPool.query(\`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  \`);
});

// Clean up after all tests
afterAll(async () => {
  await testPool.query('DROP TABLE IF EXISTS users');
  await testPool.end();
});
`})}),`
`,e.jsx(n.h2,{children:"Testing Express API with Real Database"}),`
`,e.jsx(n.h3,{children:"Application Setup"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// app.js
const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Routes
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    const result = await pool.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [name, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') { // Unique violation
      res.status(409).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: 'Database error' });
    }
  }
});

module.exports = app;
`})}),`
`,e.jsx(n.h3,{children:"Integration Tests"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// tests/integration/users.test.js
const request = require('supertest');
const app = require('../../app');
const { pool } = require('../../db');

describe('User API Integration Tests', () => {
  beforeEach(async () => {
    // Clean up and seed test data
    await pool.query('DELETE FROM users');
    await pool.query(
      "INSERT INTO users (name, email) VALUES ('Test User', 'test@example.com')"
    );
  });

  afterAll(async () => {
    await pool.end();
  });

  describe('GET /api/users', () => {
    test('returns all users', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body).toBeInstanceOf(Array);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('name');
      expect(response.body[0]).toHaveProperty('email');
    });
  });

  describe('POST /api/users', () => {
    test('creates a new user', async () => {
      const newUser = {
        name: 'John Doe',
        email: 'john@example.com'
      };

      const response = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(newUser.name);
      expect(response.body.email).toBe(newUser.email);
    });

    test('returns 409 for duplicate email', async () => {
      const duplicateUser = {
        name: 'Another User',
        email: 'test@example.com' // Already exists from beforeEach
      };

      const response = await request(app)
        .post('/api/users')
        .send(duplicateUser)
        .expect(409);

      expect(response.body).toHaveProperty('error');
    });

    test('returns 400 for missing fields', async () => {
      const incompleteUser = {
        name: 'John Doe'
        // Missing email
      };

      await request(app)
        .post('/api/users')
        .send(incompleteUser)
        .expect(400);
    });
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Testing Authentication Flows"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// tests/integration/auth.test.js
const request = require('supertest');
const app = require('../../app');
const jwt = require('jsonwebtoken');
const db = require('../../db');

describe('Authentication Integration', () => {
  let authToken;

  beforeEach(async () => {
    // Create a test user
    await db.query('DELETE FROM users');
    const result = await db.query(
      "INSERT INTO users (name, email, password_hash) VALUES ('Test User', 'test@example.com', $1) RETURNING id",
      [await bcrypt.hash('password123', 10)]
    );
    
    // Generate auth token
    authToken = jwt.sign(
      { userId: result.rows[0].id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
  });

  test('access protected route with valid token', async () => {
    const response = await request(app)
      .get('/api/profile')
      .set('Authorization', \`Bearer \${authToken}\`)
      .expect(200);

    expect(response.body).toHaveProperty('email', 'test@example.com');
  });

  test('reject access without token', async () => {
    await request(app)
      .get('/api/profile')
      .expect(401);
  });

  test('reject access with invalid token', async () => {
    await request(app)
      .get('/api/profile')
      .set('Authorization', 'Bearer invalid-token')
      .expect(401);
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Testing External Service Integrations"}),`
`,e.jsx(n.h3,{children:"Using Nock to Mock HTTP Requests"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// tests/integration/payment.test.js
const nock = require('nock');
const request = require('supertest');
const app = require('../../app');

describe('Payment Integration', () => {
  test('processes payment via external API', async () => {
    // Mock external payment API
    nock('https://api.stripe.com')
      .post('/v1/charges')
      .reply(200, {
        id: 'ch_123456',
        status: 'succeeded',
        amount: 2000
      });

    const response = await request(app)
      .post('/api/payments')
      .send({
        amount: 20.00,
        source: 'tok_visa'
      })
      .expect(200);

    expect(response.body.status).toBe('succeeded');
    expect(response.body.amount).toBe(2000);
  });

  test('handles external API failure', async () => {
    nock('https://api.stripe.com')
      .post('/v1/charges')
      .replyWithError('Service unavailable');

    await request(app)
      .post('/api/payments')
      .send({
        amount: 20.00,
        source: 'tok_visa'
      })
      .expect(500);
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Testing with Prisma ORM"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// tests/integration/prisma.test.js
const { PrismaClient } = require('@prisma/client');
const request = require('supertest');
const app = require('../../app');

const prisma = new PrismaClient({
  datasources: {
    db: { url: process.env.TEST_DATABASE_URL }
  }
});

describe('Prisma Integration Tests', () => {
  beforeEach(async () => {
    // Clean up
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test('creates user via API and verifies in database', async () => {
    const userData = {
      email: 'test@example.com',
      name: 'Test User',
      password: 'password123'
    };

    // Make API request
    const response = await request(app)
      .post('/api/users')
      .send(userData)
      .expect(201);

    // Verify in database
    const userInDb = await prisma.user.findUnique({
      where: { email: userData.email }
    });

    expect(userInDb).not.toBeNull();
    expect(userInDb.name).toBe(userData.name);
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Test Data Management"}),`
`,e.jsx(n.h3,{children:"Using Factories"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// tests/factories/userFactory.js
const bcrypt = require('bcrypt');

async function createUser(overrides = {}) {
  const defaultUser = {
    name: 'Test User',
    email: \`test-\${Date.now()}@example.com\`,
    password_hash: await bcrypt.hash('password123', 10)
  };

  const userData = { ...defaultUser, ...overrides };
  
  const result = await db.query(
    'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
    [userData.name, userData.email, userData.password_hash]
  );

  return result.rows[0];
}

module.exports = { createUser };
`})}),`
`,e.jsx(n.h3,{children:"Database Transactions for Tests"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Rollback after each test
beforeEach(async () => {
  await db.query('BEGIN');
});

afterEach(async () => {
  await db.query('ROLLBACK');
});

test('user creation within transaction', async () => {
  const user = await createUser();
  expect(user).toHaveProperty('id');
  // Changes rolled back automatically
});
`})}),`
`,e.jsx(n.h2,{children:"Testing Middleware Chains"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// tests/integration/middleware.test.js
const request = require('supertest');
const app = require('../../app');

describe('Middleware Integration', () => {
  test('request passes through middleware chain', async () => {
    // Suppose we have: logger → auth → validator → handler
    const response = await request(app)
      .post('/api/protected-resource')
      .set('Authorization', \`Bearer \${validToken}\`)
      .send({ data: 'test' })
      .expect(200);

    // Verify middleware effects (logged, authenticated, validated)
    expect(response.body).toHaveProperty('success', true);
  });

  test('request rejected by auth middleware', async () => {
    const response = await request(app)
      .post('/api/protected-resource')
      .send({ data: 'test' })
      .expect(401);

    expect(response.body).toHaveProperty('error');
  });
});
`})}),`
`,e.jsx(s,{type:"warning",children:e.jsx(n.p,{children:"Integration tests are slower than unit tests. Run them separately or in a different stage of your CI pipeline."})}),`
`,e.jsx(n.h2,{children:"Running Integration Tests"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-json",children:`// package.json
{
  "scripts": {
    "test:unit": "jest --testPathPattern=unit",
    "test:integration": "jest --testPathPattern=integration",
    "test": "jest"
  }
}
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Run only integration tests
NODE_ENV=test npx jest --testPathPattern=integration

# Run with timeout (integration tests can be slow)
npx jest --testPathPattern=integration --testTimeout=10000
`})}),`
`,e.jsx(n.h2,{children:"Exercise: Build Integration Test Suite"}),`
`,e.jsx(n.p,{children:"Create integration tests for a blog API with these endpoints:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`GET    /api/posts        → List all posts
POST   /api/posts        → Create new post
GET    /api/posts/:id    → Get single post
PUT    /api/posts/:id    → Update post
DELETE /api/posts/:id    → Delete post
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Requirements:"})}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Set up test database"}),`
`,e.jsx(n.li,{children:"Create posts and verify in database"}),`
`,e.jsx(n.li,{children:"Test authorization (only author can update/delete)"}),`
`,e.jsx(n.li,{children:"Test error cases (not found, unauthorized)"}),`
`,e.jsx(n.li,{children:"Clean up after each test"}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsx(n.p,{children:"Integration tests verify component interactions. Key takeaways:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Use separate test database"}),`
`,e.jsx(n.li,{children:"Clean up test data between tests"}),`
`,e.jsx(n.li,{children:"Test full request/response cycles"}),`
`,e.jsx(n.li,{children:"Mock external services with nock or similar"}),`
`,e.jsx(n.li,{children:"Test authentication and authorization flows"}),`
`,e.jsx(n.li,{children:"Use factories for test data generation"}),`
`]}),`
`,e.jsx(n.p,{children:"This completes Phase 8! You now understand testing fundamentals, Jest, and integration testing. In Phase 9, we'll apply everything to build real-world projects."})]})}function l(t={}){const{wrapper:n}={...r(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(a,{...t})}):a(t)}function i(t,n){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{l as default};
