import{j as e}from"./index-D3zHALln.js";import{u as i}from"./index-D4SotiqN.js";function r(s){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...s.components},{Callout:t}=n;return t||a("Callout"),e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Testing Fundamentals"
phase: 8
phaseName: "Testing & Quality"
lesson: 1
slug: "testing-fundamentals"
description: "Master the fundamentals of software testing: unit tests, integration tests, E2E tests, test pyramids, and testing best practices for backend applications."
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:'"Understand the testing pyramid (Unit, Integration, E2E)"'}),`
`,e.jsx(n.li,{children:'"Learn testing terminology and concepts"'}),`
`,e.jsx(n.li,{children:'"Write effective unit tests"'}),`
`,e.jsx(n.li,{children:'"Use test doubles: mocks, stubs, fakes, spies"'}),`
`,e.jsx(n.li,{children:`"Apply testing best practices"
keywords:`}),`
`,e.jsx(n.li,{children:'"testing"'}),`
`,e.jsx(n.li,{children:'"unit testing"'}),`
`,e.jsx(n.li,{children:'"integration testing"'}),`
`,e.jsx(n.li,{children:'"e2e testing"'}),`
`,e.jsx(n.li,{children:'"test pyramid"'}),`
`,e.jsx(n.li,{children:'"mocks"'}),`
`,e.jsx(n.li,{children:'"stubs"'}),`
`,e.jsx(n.li,{children:'"test driven development"'}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h1,{children:"Testing Fundamentals"}),`
`,e.jsx(n.p,{children:"Testing is a critical part of software development that ensures your code works correctly, prevents regressions, and enables confident refactoring."}),`
`,e.jsx(n.h2,{children:"The Testing Pyramid"}),`
`,e.jsx(n.p,{children:"The testing pyramid is a concept that defines the types of tests you should write and their proportions."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`        /\\
       /E2E\\    ← Few, slow, expensive
      /______\\
     /        \\
    / Integration\\  ← Moderate number, moderate speed
   /____________\\
  /              \\
 / Unit Tests     \\ ← Many, fast, cheap
/________________\\
`})}),`
`,e.jsx(n.h3,{children:"Test Types Comparison"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Scope"}),e.jsx(n.th,{children:"Speed"}),e.jsx(n.th,{children:"Cost"}),e.jsx(n.th,{children:"Tools"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Unit"})}),e.jsx(n.td,{children:"Single function/class"}),e.jsx(n.td,{children:"Very Fast"}),e.jsx(n.td,{children:"Low"}),e.jsx(n.td,{children:"Jest, Vitest"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Integration"})}),e.jsx(n.td,{children:"Multiple components"}),e.jsx(n.td,{children:"Fast"}),e.jsx(n.td,{children:"Medium"}),e.jsx(n.td,{children:"Supertest, Jest"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"E2E"})}),e.jsx(n.td,{children:"Full system"}),e.jsx(n.td,{children:"Slow"}),e.jsx(n.td,{children:"High"}),e.jsx(n.td,{children:"Playwright, Cypress"})]})]})]}),`
`,e.jsx(t,{type:"info",children:e.jsx(n.p,{children:"Follow the pyramid: write many unit tests, fewer integration tests, and even fewer E2E tests. This gives you the best balance of confidence and speed."})}),`
`,e.jsx(n.h2,{children:"Unit Testing"}),`
`,e.jsx(n.p,{children:"Unit tests verify the smallest testable parts of an application (functions, methods, classes) in isolation."}),`
`,e.jsx(n.h3,{children:"Characteristics of Good Unit Tests"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Fast"}),": Run in milliseconds"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Isolated"}),": No dependencies on external systems"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Repeatable"}),": Same result every time"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Self-Validating"}),": Pass or fail automatically"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Timely"}),": Written alongside production code"]}),`
`]}),`
`,e.jsx(n.h3,{children:"Example Unit Test (Jest)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// math.js
function add(a, b) {
  return a + b;
}

function divide(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}

module.exports = { add, divide };
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// math.test.js
const { add, divide } = require('./math');

describe('add', () => {
  test('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('handles negative numbers', () => {
    expect(add(-1, -2)).toBe(-3);
  });

  test('handles zero', () => {
    expect(add(5, 0)).toBe(5);
  });
});

describe('divide', () => {
  test('divides two numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('throws on division by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Test Doubles"}),`
`,e.jsx(n.p,{children:"Test doubles are substitutes for dependencies used in testing."}),`
`,e.jsx(n.h3,{children:"Types of Test Doubles"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Purpose"}),e.jsx(n.th,{children:"Example"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Dummy"})}),e.jsx(n.td,{children:"Passed but never used"}),e.jsx(n.td,{children:"Null object passed to satisfy signature"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Stub"})}),e.jsx(n.td,{children:"Provides canned answers"}),e.jsx(n.td,{children:"Returns predefined data"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Spy"})}),e.jsx(n.td,{children:"Records calls and arguments"}),e.jsx(n.td,{children:"Tracks function invocations"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Mock"})}),e.jsx(n.td,{children:"Verifies expectations"}),e.jsx(n.td,{children:"Asserts method was called correctly"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Fake"})}),e.jsx(n.td,{children:"Working implementation for testing"}),e.jsx(n.td,{children:"In-memory database"})]})]})]}),`
`,e.jsx(n.h3,{children:"Using Jest Mocks"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Function that depends on external service
async function getUser(id, userService) {
  return await userService.fetchUser(id);
}

// Test with mock
test('getUser calls userService.fetchUser', async () => {
  const mockUserService = {
    fetchUser: jest.fn().mockResolvedValue({ id: 1, name: 'John' })
  };

  const user = await getUser(1, mockUserService);

  expect(mockUserService.fetchUser).toHaveBeenCalledWith(1);
  expect(user.name).toBe('John');
});
`})}),`
`,e.jsx(n.h3,{children:"Spying on Methods"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`const userService = {
  fetchUser: async (id) => ({ id, name: 'User' })
};

test('spy on fetchUser', async () => {
  const spy = jest.spyOn(userService, 'fetchUser');
  
  await userService.fetchUser(1);
  
  expect(spy).toHaveBeenCalledWith(1);
  spy.mockRestore(); // Clean up
});
`})}),`
`,e.jsx(n.h2,{children:"Integration Testing"}),`
`,e.jsx(n.p,{children:"Integration tests verify that different parts of the system work together correctly."}),`
`,e.jsx(n.h3,{children:"What to Test in Integration"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"API endpoints with database"}),`
`,e.jsx(n.li,{children:"Service-to-service communication"}),`
`,e.jsx(n.li,{children:"Database queries and transactions"}),`
`,e.jsx(n.li,{children:"Authentication flows"}),`
`,e.jsx(n.li,{children:"External API integrations"}),`
`]}),`
`,e.jsx(n.h3,{children:"Example: API Integration Test"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Using Supertest with Express
const request = require('supertest');
const app = require('./app');
const db = require('./db');

beforeAll(async () => {
  await db.connect();
});

afterAll(async () => {
  await db.disconnect();
});

describe('POST /api/users', () => {
  test('creates a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123'
      })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('John Doe');
    expect(response.body).not.toHaveProperty('password');
  });

  test('returns 400 for invalid email', async () => {
    await request(app)
      .post('/api/users')
      .send({
        name: 'John Doe',
        email: 'invalid-email',
        password: 'password123'
      })
      .expect(400);
  });
});
`})}),`
`,e.jsx(n.h2,{children:"End-to-End (E2E) Testing"}),`
`,e.jsx(n.p,{children:"E2E tests verify the entire system works together from user's perspective."}),`
`,e.jsx(n.h3,{children:"When to Use E2E Tests"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Critical user journeys (login, checkout)"}),`
`,e.jsx(n.li,{children:"Cross-browser compatibility"}),`
`,e.jsx(n.li,{children:"Real-world scenarios"}),`
`]}),`
`,e.jsx(n.h3,{children:"Example: Playwright E2E Test"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// e2e/login.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Login Flow', () => {
  test('successful login', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    await page.fill('[data-testid="email"]', 'user@example.com');
    await page.fill('[data-testid="password"]', 'password123');
    await page.click('[data-testid="login-button"]');
    
    await expect(page).toHaveURL('http://localhost:3000/dashboard');
    await expect(page.locator('[data-testid="welcome"]')).toContainText('Welcome');
  });
});
`})}),`
`,e.jsx(n.h2,{children:"Test-Driven Development (TDD)"}),`
`,e.jsx(n.p,{children:"TDD is a development process where you write tests before writing the actual code."}),`
`,e.jsx(n.h3,{children:"Red-Green-Refactor Cycle"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`1. RED: Write a failing test
       ↓
2. GREEN: Write minimal code to pass the test
       ↓
3. REFACTOR: Improve code while keeping tests green
       ↓
   (Repeat)
`})}),`
`,e.jsx(n.h3,{children:"TDD Example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Step 1: Write failing test
test('calculator adds numbers', () => {
  const calc = new Calculator();
  expect(calc.add(2, 3)).toBe(5); // FAILS - Calculator doesn't exist yet
});

// Step 2: Write minimal code
class Calculator {
  add(a, b) {
    return a + b; // Just enough to pass
  }
}

// Step 3: Refactor if needed, add more tests
test('calculator subtracts numbers', () => {
  const calc = new Calculator();
  expect(calc.subtract(5, 3)).toBe(2);
});
`})}),`
`,e.jsx(t,{type:"tip",children:e.jsx(n.p,{children:"TDD helps you think about requirements before implementation and ensures you always have test coverage."})}),`
`,e.jsx(n.h2,{children:"Testing Best Practices"}),`
`,e.jsx(n.h3,{children:"1. Test Names Should Be Descriptive"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Bad
test('test add', () => { ... });

// ✅ Good
test('add should return sum of two positive numbers', () => { ... });
`})}),`
`,e.jsx(n.h3,{children:"2. Follow AAA Pattern"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`test('user registration', () => {
  // Arrange
  const userService = new UserService();
  const userData = { name: 'John', email: 'john@example.com' };
  
  // Act
  const user = userService.register(userData);
  
  // Assert
  expect(user.name).toBe('John');
  expect(user.email).toBe('john@example.com');
});
`})}),`
`,e.jsx(n.h3,{children:"3. Test One Thing Per Test"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Testing multiple things
test('user operations', () => {
  // test registration
  // test login
  // test profile update
});

// ✅ Test one thing
test('register creates user with hashed password', () => { ... });
test('login returns token for valid credentials', () => { ... });
`})}),`
`,e.jsx(n.h3,{children:"4. Use Setup and Teardown"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`describe('UserService', () => {
  let db;
  let userService;

  beforeEach(() => {
    db = new MockDatabase();
    userService = new UserService(db);
  });

  afterEach(() => {
    db.close();
  });

  test('...', () => { ... });
});
`})}),`
`,e.jsx(n.h3,{children:"5. Don't Test Implementation Details"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Testing internals
test('private method is called', () => {
  const obj = new MyClass();
  const spy = jest.spyOn(obj, 'privateMethod');
  obj.publicMethod();
  expect(spy).toHaveBeenCalled(); // Fragile!
});

// ✅ Test behavior
test('public method returns expected result', () => {
  const obj = new MyClass();
  const result = obj.publicMethod();
  expect(result).toBe(expectedValue);
});
`})}),`
`,e.jsx(n.h2,{children:"Code Coverage"}),`
`,e.jsx(n.p,{children:"Code coverage measures how much of your code is executed during tests."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Jest with coverage
npx jest --coverage

# Coverage thresholds in jest.config.js
module.exports = {
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
`})}),`
`,e.jsx(t,{type:"warning",children:e.jsx(n.p,{children:"100% code coverage doesn't mean your code is bug-free. Focus on testing critical paths and edge cases rather than chasing 100% coverage."})}),`
`,e.jsx(n.h2,{children:"Exercise: Write Unit Tests"}),`
`,e.jsx(n.p,{children:"Write tests for this validation function:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`function validateUser(user) {
  const errors = [];
  
  if (!user.name || user.name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  
  if (!user.email || !user.email.includes('@')) {
    errors.push('Valid email is required');
  }
  
  if (!user.password || user.password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Your Task:"})}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Write tests for valid user"}),`
`,e.jsx(n.li,{children:"Test each validation rule"}),`
`,e.jsx(n.li,{children:"Test multiple errors at once"}),`
`,e.jsx(n.li,{children:"Aim for 100% coverage"}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsx(n.p,{children:"Testing is essential for reliable software. Key takeaways:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Follow the testing pyramid: many unit tests, fewer integration tests, few E2E tests"}),`
`,e.jsx(n.li,{children:"Use test doubles to isolate units"}),`
`,e.jsx(n.li,{children:"Follow AAA pattern (Arrange, Act, Assert)"}),`
`,e.jsx(n.li,{children:"Test behavior, not implementation"}),`
`,e.jsx(n.li,{children:"Practice TDD for better design"}),`
`]}),`
`,e.jsx(n.p,{children:"In the next lesson, we'll dive deeper into Jest testing for Node.js applications."})]})}function d(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}function a(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{d as default};
