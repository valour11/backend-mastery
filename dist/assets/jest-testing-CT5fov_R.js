import{j as e}from"./index-D3zHALln.js";import{u as c}from"./index-D4SotiqN.js";function r(s){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...s.components},{Callout:t}=n;return t||a("Callout"),e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Jest Testing for Node.js"
phase: 8
phaseName: "Testing & Quality"
lesson: 2
slug: "jest-testing"
description: "Master Jest testing framework for Node.js applications. Learn setup, assertions, mocking, async testing, and advanced Jest features."
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:'"Set up Jest in Node.js projects"'}),`
`,e.jsx(n.li,{children:'"Write comprehensive test suites with Jest"'}),`
`,e.jsx(n.li,{children:'"Use Jest matchers and assertions"'}),`
`,e.jsx(n.li,{children:'"Mock modules and functions with Jest"'}),`
`,e.jsx(n.li,{children:'"Test asynchronous code"'}),`
`,e.jsx(n.li,{children:`"Use snapshots and coverage reports"
keywords:`}),`
`,e.jsx(n.li,{children:'"jest"'}),`
`,e.jsx(n.li,{children:'"node.js testing"'}),`
`,e.jsx(n.li,{children:'"mocking"'}),`
`,e.jsx(n.li,{children:'"assertions"'}),`
`,e.jsx(n.li,{children:'"test suites"'}),`
`,e.jsx(n.li,{children:'"async testing"'}),`
`,e.jsx(n.li,{children:'"snapshots"'}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h1,{children:"Jest Testing for Node.js"}),`
`,e.jsx(n.p,{children:"Jest is a delightful JavaScript testing framework developed by Facebook. It's widely used for testing Node.js applications and React components."}),`
`,e.jsx(n.h2,{children:"Why Jest?"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Zero configuration"}),": Works out of the box for most JavaScript projects"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Fast"}),": Runs tests in parallel"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Built-in mocking"}),": Powerful mock functions and modules"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Code coverage"}),": Built-in coverage reports"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Snapshot testing"}),": Great for UI and large objects"]}),`
`]}),`
`,e.jsx(t,{type:"info",children:e.jsx(n.p,{children:"Jest is the default test runner for many frameworks including Next.js, Create React App, and NestJS."})}),`
`,e.jsx(n.h2,{children:"Setting Up Jest"}),`
`,e.jsx(n.h3,{children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Install Jest as dev dependency
npm install --save-dev jest

# For TypeScript projects
npm install --save-dev jest @types/jest ts-jest
`})}),`
`,e.jsx(n.h3,{children:"Configuration"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"jest.config.js"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`module.exports = {
  testEnvironment: 'node',
  coverageProvider: 'v8',
  collectCoverageFrom: [
    'src/**/*.{js,ts}',
    '!src/**/*.d.ts',
    '!src/index.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts']
};
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"package.json"}),":"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-json",children:`{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
`})}),`
`,e.jsx(n.h2,{children:"Basic Test Structure"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// math.test.js
const { add, subtract } = require('./math');

describe('Math operations', () => {
  describe('add', () => {
    test('adds two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('handles negative numbers', () => {
      expect(add(-1, -2)).toBe(-3);
    });
  });

  describe('subtract', () => {
    test('subtracts second number from first', () => {
      expect(subtract(5, 3)).toBe(2);
    });
  });
});
`})}),`
`,e.jsx(n.h3,{children:"Key Concepts"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Term"}),e.jsx(n.th,{children:"Description"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"describe"})}),e.jsx(n.td,{children:"Groups related tests"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"test"})," or ",e.jsx(n.code,{children:"it"})]}),e.jsx(n.td,{children:"Defines a single test"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"expect"})}),e.jsx(n.td,{children:"Creates assertion"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"beforeEach"})}),e.jsx(n.td,{children:"Runs before each test"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"afterEach"})}),e.jsx(n.td,{children:"Runs after each test"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"beforeAll"})}),e.jsx(n.td,{children:"Runs once before all tests"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"afterAll"})}),e.jsx(n.td,{children:"Runs once after all tests"})]})]})]}),`
`,e.jsx(n.h2,{children:"Jest Matchers"}),`
`,e.jsx(n.p,{children:"Matchers are used to assert values in tests."}),`
`,e.jsx(n.h3,{children:"Common Matchers"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Equality
expect(value).toBe(5);              // Strict equality (===)
expect(value).toEqual({ a: 1 });   // Deep equality
expect(value).not.toBeNull();       // Negation

// Truthiness
expect(value).toBeNull();
expect(value).toBeUndefined();
expect(value).toBeDefined();
expect(value).toBeTruthy();
expect(value).toBeFalsy();

// Numbers
expect(value).toBeGreaterThan(10);
expect(value).toBeGreaterThanOrEqual(10);
expect(value).toBeLessThan(10);
expect(value).toBeCloseTo(0.3);     // Floating point

// Strings
expect('hello world').toMatch(/world/);
expect('hello').not.toMatch(/goodbye/);

// Arrays
expect([1, 2, 3]).toContain(2);
expect([1, 2, 3]).toHaveLength(3);

// Objects
expect({ name: 'John' }).toHaveProperty('name');
expect({ name: 'John' }).toHaveProperty('name', 'John');
`})}),`
`,e.jsx(n.h2,{children:"Testing Asynchronous Code"}),`
`,e.jsx(n.h3,{children:"Testing Promises"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Function returning promise
async function fetchUser(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  return response.json();
}

// Method 1: Return promise
test('fetches user data', () => {
  return expect(fetchUser(1)).resolves.toEqual({
    id: 1,
    name: 'John'
  });
});

// Method 2: Async/await
test('fetches user data', async () => {
  const user = await fetchUser(1);
  expect(user.name).toBe('John');
});

// Testing rejected promises
test('throws error for invalid user', async () => {
  await expect(fetchUser(-1)).rejects.toThrow('User not found');
});
`})}),`
`,e.jsx(n.h3,{children:"Testing Callbacks"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`function fetchData(callback) {
  setTimeout(() => {
    callback('data');
  }, 100);
}

test('callback receives data', (done) => {
  fetchData((data) => {
    expect(data).toBe('data');
    done(); // Signal test complete
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Mock Functions"}),`
`,e.jsx(n.p,{children:"Mock functions let you test how functions are called and configure return values."}),`
`,e.jsx(n.h3,{children:"Creating Mocks"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`test('mock function tracks calls', () => {
  const mockFn = jest.fn();
  
  mockFn('arg1', 'arg2');
  mockFn('arg3');
  
  expect(mockFn).toHaveBeenCalledTimes(2);
  expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
  expect(mockFn.mock.calls[1][0]).toBe('arg3');
});

// Configure return value
test('mock returns value', () => {
  const mockFn = jest.fn().mockReturnValue('mocked');
  expect(mockFn()).toBe('mocked');
});

// Mock resolved/rejected promises
test('mock async function', async () => {
  const mockFn = jest.fn().mockResolvedValue({ data: 'test' });
  const result = await mockFn();
  expect(result.data).toBe('test');
});
`})}),`
`,e.jsx(n.h2,{children:"Module Mocking"}),`
`,e.jsx(n.h3,{children:"Mocking Entire Modules"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// userService.js - module we want to mock
module.exports = {
  getUser: async (id) => ({ id, name: 'Real User' })
};

// In test file
jest.mock('./userService');

const userService = require('./userService');

test('uses mocked userService', async () => {
  userService.getUser.mockResolvedValue({ id: 1, name: 'Mocked User' });
  
  const user = await userService.getUser(1);
  expect(user.name).toBe('Mocked User');
});
`})}),`
`,e.jsx(n.h3,{children:"Partial Mocking"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`jest.mock('./userService', () => ({
  ...jest.requireActual('./userService'),
  getUser: jest.fn().mockResolvedValue({ id: 1 })
}));
`})}),`
`,e.jsx(n.h2,{children:"Testing Express APIs with Supertest"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// app.test.js
const request = require('supertest');
const app = require('./app');

describe('API Endpoints', () => {
  test('GET /api/users returns users', async () => {
    const response = await request(app)
      .get('/api/users')
      .expect('Content-Type', /json/)
      .expect(200);
    
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/users creates user', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    };
    
    const response = await request(app)
      .post('/api/users')
      .send(userData)
      .expect(201);
    
    expect(response.body.name).toBe(userData.name);
  });

  test('GET /api/users/:id returns single user', async () => {
    const response = await request(app)
      .get('/api/users/1')
      .expect(200);
    
    expect(response.body).toHaveProperty('id', 1);
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Snapshot Testing"}),`
`,e.jsx(n.p,{children:"Snapshot tests capture the output of a component or function and compare it to a saved snapshot."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`test('generates correct user object', () => {
  const user = generateUser({
    name: 'John',
    email: 'john@example.com'
  });
  
  expect(user).toMatchSnapshot();
});

// Update snapshots
// npx jest --updateSnapshot
`})}),`
`,e.jsx(t,{type:"tip",children:e.jsx(n.p,{children:"Use snapshots for large objects or configurations that shouldn't change unexpectedly. Don't use for simple values or things that change frequently."})}),`
`,e.jsx(n.h2,{children:"Testing Best Practices with Jest"}),`
`,e.jsx(n.h3,{children:"1. Use Descriptive Test Names"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌
test('test1', () => { ... });

// ✅
test('createUser should hash password before saving', () => { ... });
`})}),`
`,e.jsx(n.h3,{children:"2. Clean Up with AfterEach"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`let db;

beforeEach(() => {
  db = createTestDatabase();
});

afterEach(() => {
  db.close();
});
`})}),`
`,e.jsx(n.h3,{children:"3. Use Factories for Test Data"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`function createUser(overrides = {}) {
  return {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    ...overrides
  };
}

test('user has correct name', () => {
  const user = createUser({ name: 'Jane' });
  expect(user.name).toBe('Jane');
});
`})}),`
`,e.jsx(n.h3,{children:"4. Test Edge Cases"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`test('divide handles edge cases', () => {
  expect(divide(0, 5)).toBe(0);
  expect(divide(-10, 2)).toBe(-5);
  expect(() => divide(10, 0)).toThrow();
});
`})}),`
`,e.jsx(n.h2,{children:"Code Coverage in Jest"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Run with coverage
npx jest --coverage

# Output shows:
# ----------|---------|----------|---------|---------
# File      | % Stmts | % Branch | % Funcs | % Lines
# ----------|---------|----------|---------|---------
# All files |   85.21 |    78.95 |   91.67 |   85.21
# ----------|---------|----------|---------|---------
`})}),`
`,e.jsxs(n.p,{children:["Coverage report is generated in ",e.jsx(n.code,{children:"coverage/"})," directory."]}),`
`,e.jsx(n.h2,{children:"Exercise: Test an Express Route"}),`
`,e.jsx(n.p,{children:"Create tests for this Express route:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// routes/posts.js
const express = require('express');
const router = express.Router();

router.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

router.post('/api/posts', async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Your Task:"})}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Set up supertest with the router"}),`
`,e.jsxs(n.li,{children:["Mock the ",e.jsx(n.code,{children:"Post"})," model"]}),`
`,e.jsx(n.li,{children:"Test GET /api/posts success case"}),`
`,e.jsx(n.li,{children:"Test POST /api/posts creates post"}),`
`,e.jsx(n.li,{children:"Test error handling"}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsx(n.p,{children:"Jest is a powerful testing framework for Node.js. Key takeaways:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Zero-config setup with sensible defaults"}),`
`,e.jsx(n.li,{children:"Rich matcher library for assertions"}),`
`,e.jsx(n.li,{children:"Built-in mocking for functions and modules"}),`
`,e.jsx(n.li,{children:"Great for testing Express APIs with supertest"}),`
`,e.jsx(n.li,{children:"Use snapshots judiciously"}),`
`,e.jsx(n.li,{children:"Aim for meaningful coverage, not 100%"}),`
`]}),`
`,e.jsx(n.p,{children:"In the next lesson, we'll cover integration testing strategies for backend applications."})]})}function l(s={}){const{wrapper:n}={...c(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}function a(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{l as default};
