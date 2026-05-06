import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function s(n){const r={blockquote:"blockquote",code:"code",em:"em",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r.hr,{}),`
`,e.jsx(r.p,{children:`title: "Error Handling & Validation"
description: "Middleware errors, validation, and debugging"
phase: "phase-3"
order: 4
estimatedReadTime: 14
difficulty: "intermediate"
tags: ["error-handling", "validation"]
objectives:`}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Implement centralized error handling"}),`
`,e.jsx(r.li,{children:"Validate input with express-validator"}),`
`,e.jsx(r.li,{children:"Handle async errors properly"}),`
`,e.jsx(r.li,{children:"Create custom error classes"}),`
`,e.jsx(r.li,{children:"Debug Express applications"}),`
`]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{children:"Why Error Handling Matters"}),`
`,e.jsx(r.p,{children:"Proper error handling:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Prevents your server from crashing"}),`
`,e.jsx(r.li,{children:"Provides meaningful feedback to API consumers"}),`
`,e.jsx(r.li,{children:"Helps you debug issues faster"}),`
`,e.jsx(r.li,{children:"Improves security (don't leak internal details)"}),`
`]}),`
`,e.jsx(r.h2,{children:"Express Error Middleware"}),`
`,e.jsxs(r.p,{children:["Error-handling middleware is identified by ",e.jsx(r.strong,{children:"4 parameters"})," (",e.jsx(r.code,{children:"err, req, res, next"}),"):"]}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-javascript",children:`// This must be AFTER all other app.use() and routes!
app.use((err, req, res, next) => {
  console.error(\`[\${new Date().toISOString()}] \${err.stack}\`);

  const status = err.status || 500;
  const message = err.status && err.status < 500
    ? err.message
    : "Internal server error";

  res.status(status).json({
    error: {
      message,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    }
  });
});
`})}),`
`,e.jsxs(r.blockquote,{children:[`
`,e.jsxs(r.p,{children:[e.jsx(r.strong,{children:"Order Matters"}),": Error middleware must be defined ",e.jsx(r.em,{children:"after"})," all other middleware and routes!"]}),`
`]}),`
`,e.jsx(r.h2,{children:"Handling Async Errors"}),`
`,e.jsx(r.h3,{children:"The Problem"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-javascript",children:`// ❌ This doesn't work as expected!
app.get("/api/users/:id", async (req, res) => {
  throw new Error("Something went wrong"); // Error is lost!
});
`})}),`
`,e.jsx(r.h3,{children:"Solution 1: try/catch"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-javascript",children:`app.get("/api/users/:id", async (req, res, next) => {
  try {
    const user = await db.users.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    next(err); // Pass to error middleware
  }
});
`})}),`
`,e.jsx(r.h3,{children:"Solution 2: Async wrapper (recommended)"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-javascript",children:`// Wrapper function
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Usage
app.get("/api/users/:id", asyncHandler(async (req, res) => {
  const user = await db.users.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(user);
}));
`})}),`
`,e.jsx(r.h2,{children:"Input Validation"}),`
`,e.jsx(r.h3,{children:"Using express-validator"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-bash",children:`npm install express-validator
`})}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-javascript",children:`import { body, validationResult } from "express-validator";

app.post(
  "/api/users",
  // Validation rules
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 8 }),
  body("name").trim().notEmpty(),

  // Check results
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        error: "Validation failed",
        details: errors.array(),
      });
    }
    next();
  },

  // Actual handler
  async (req, res) => {
    const { email, password, name } = req.body;
    // Create user...
    res.status(201).json({ id: 1, email, name });
  }
);
`})}),`
`,e.jsx(r.h2,{children:"Custom Error Classes"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-javascript",children:`class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends AppError {
  constructor(details) {
    super("Validation failed", 422);
    this.details = details;
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(\`\${resource} not found\`, 404);
  }
}

// Usage
app.get("/api/users/:id", async (req, res, next) => {
  const user = await db.users.findById(req.params.id);
  if (!user) {
    throw new NotFoundError("User");
  }
  res.json(user);
});
`})}),`
`,e.jsxs(r.blockquote,{children:[`
`,e.jsxs(r.p,{children:[e.jsx(r.strong,{children:"Tip"}),": Custom error classes make your error handling more expressive and consistent."]}),`
`]}),`
`,e.jsx(r.h2,{children:"Debugging Express Apps"}),`
`,e.jsx(r.h3,{children:"Using the DEBUG Environment Variable"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-bash",children:`# Debug specific modules
DEBUG=express:* node index.js

# Debug your own modules
DEBUG=app:* node index.js
`})}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-javascript",children:`import debug from "debug";
const log = debug("app:server");

log("Server starting on port %d", port);
`})}),`
`,e.jsx(r.h3,{children:"Logging Best Practices"}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Level"}),e.jsx(r.th,{children:"When to use"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"error"})}),e.jsx(r.td,{children:"Application crashes, critical failures"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"warn"})}),e.jsx(r.td,{children:"Unexpected but recoverable situations"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"info"})}),e.jsx(r.td,{children:"Important business events"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"debug"})}),e.jsx(r.td,{children:"Detailed debugging information"})]})]})]}),`
`,e.jsx(r.h2,{children:"Summary"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Error middleware"})," needs 4 parameters (",e.jsx(r.code,{children:"err, req, res, next"}),") and must be ",e.jsx(r.em,{children:"last"})]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Async errors"})," must be passed to ",e.jsx(r.code,{children:"next(err)"})," — use an async wrapper"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"express-validator"})," provides declarative validation rules"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Custom error classes"})," make error types explicit and consistent"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"DEBUG"})," environment variable enables targeted debugging output"]}),`
`]})]})}function d(n={}){const{wrapper:r}={...t(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(s,{...n})}):s(n)}export{d as default};
