import{j as n}from"./index-D3zHALln.js";import{u as o}from"./index-D4SotiqN.js";function r(s){const e={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.hr,{}),`
`,n.jsx(e.p,{children:`title: "JavaScript Essentials"
description: "Variables, types, functions, and control flow"
phase: "phase-2"
order: 1
estimatedReadTime: 15
difficulty: "beginner"
tags: ["javascript", "basics"]
objectives:`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Understand variables (let, const, var)"}),`
`,n.jsx(e.li,{children:"Work with JavaScript types and values"}),`
`,n.jsx(e.li,{children:"Write functions and arrow functions"}),`
`,n.jsx(e.li,{children:"Use control flow (if, switch, loops)"}),`
`,n.jsx(e.li,{children:"Understand objects and arrays"}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{children:"Why JavaScript for Backend?"}),`
`,n.jsxs(e.p,{children:["JavaScript isn't just for browsers anymore. With ",n.jsx(e.strong,{children:"Node.js"}),", JavaScript became a first-class backend language. Understanding JavaScript fundamentals is essential before diving into Node.js and Express."]}),`
`,n.jsxs(e.blockquote,{children:[`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Did you know?"})," JavaScript is now used by 98% of websites on the client side, and millions of servers run it on the backend via Node.js."]}),`
`]}),`
`,n.jsx(e.h2,{children:"Variables and Scoping"}),`
`,n.jsx(e.h3,{children:"let and const (Modern JavaScript)"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// const: block-scoped, cannot be reassigned
const API_KEY = "abc123";

// let: block-scoped, can be reassigned
let serverPort = 3000;
serverPort = 8080; // ✅ OK - reassignment allowed

// ❌ Error: const cannot be reassigned
// API_KEY = "new-value"; // TypeError
`})}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Keyword"}),n.jsx(e.th,{children:"Reassignable"}),n.jsx(e.th,{children:"Scoped"}),n.jsx(e.th,{children:"Hoisted"}),n.jsx(e.th,{children:"Use for"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"const"})}),n.jsx(e.td,{children:"❌ No"}),n.jsx(e.td,{children:"Block"}),n.jsx(e.td,{children:"❌ No"}),n.jsx(e.td,{children:"Values that won't change"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"let"})}),n.jsx(e.td,{children:"✓ Yes"}),n.jsx(e.td,{children:"Block"}),n.jsx(e.td,{children:"❌ No"}),n.jsx(e.td,{children:"Values that will change"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"var"})}),n.jsx(e.td,{children:"✓ Yes"}),n.jsx(e.td,{children:"Function"}),n.jsx(e.td,{children:"✓ Yes"}),n.jsx(e.td,{children:"❌ Avoid in modern JS"})]})]})]}),`
`,n.jsxs(e.blockquote,{children:[`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Best Practice"}),": Default to ",n.jsx(e.code,{children:"const"}),". Only use ",n.jsx(e.code,{children:"let"})," when you know the value will be reassigned. Never use ",n.jsx(e.code,{children:"var"})," in modern code."]}),`
`]}),`
`,n.jsx(e.h2,{children:"JavaScript Types"}),`
`,n.jsx(e.p,{children:"JavaScript has 8 built-in types:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Primitive types
const name = "Server";           // string
const port = 3000;                // number (no int/float distinction)
const isRunning = true;           // boolean
const server = undefined;           // undefined
const config = null;               // null
const id = Symbol("server-id");    // symbol
const bigNum = 9007199254740991n; // bigint

// Reference type
const config = {
  host: "localhost",
  port: 3000,
};                              // object
`})}),`
`,n.jsx(e.h3,{children:"Type Coercion (Gotchas!)"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// JavaScript is dynamically typed with implicit coercion
console.log(5 + "3");    // "53" (number + string → string)
console.log(5 - "3");    // 2    (number - string → number)
console.log("5" == 5);   // true (loose equality coerces)
console.log("5" === 5);  // false (strict equality, no coercion)

// ✅ Always use strict equality
if (value === 5) { ... }
if (value !== null) { ... }
`})}),`
`,n.jsx(e.h2,{children:"Functions"}),`
`,n.jsx(e.h3,{children:"Function Declarations vs Expressions"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Function declaration (hoisted - can use before definition)
function startServer(port) {
  console.log(\`Server starting on port \${port}\`);
  return { status: "running", port };
}

// Function expression
const stopServer = function(port) {
  console.log(\`Stopping server on port \${port}\`);
};

// Arrow function (most common in modern JS)
const createServer = (port, host = "localhost") => {
  return { port, host, status: "created" };
};

// Immediately Invoked Function Expression (IIFE)
(() => {
  console.log("This runs immediately");
})();
`})}),`
`,n.jsx(e.h3,{children:"Closures (Important for Backend!)"}),`
`,n.jsxs(e.p,{children:["A ",n.jsx(e.strong,{children:"closure"})," is when a function remembers variables from its parent scope:"]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`function createConnectionPool(maxConnections) {
  let activeConnections = 0;

  return {
    connect() {
      if (activeConnections >= maxConnections) {
        return { error: "Pool exhausted" };
      }
      activeConnections++;
      return { id: activeConnections, status: "connected" };
    },
    disconnect() {
      activeConnections--;
    },
    getActive() {
      return activeConnections;
    }
  };
}

const pool = createConnectionPool(10);
pool.connect();  // { id: 1, status: "connected" }
pool.getActive(); // 1 (closure remembers activeConnections)
`})}),`
`,n.jsxs(e.blockquote,{children:[`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Why it matters for backend"}),": Closures are used extensively in middleware, route handlers, and when creating factory functions in Node.js."]}),`
`]}),`
`,n.jsx(e.h2,{children:"Control Flow"}),`
`,n.jsx(e.h3,{children:"Conditionals"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`const statusCode = 200;

// if/else
if (statusCode >= 500) {
  console.log("Server error");
} else if (statusCode >= 400) {
  console.log("Client error");
} else {
  console.log("Success");
}

// switch
switch (statusCode) {
  case 200:
    console.log("OK");
    break;
  case 404:
    console.log("Not Found");
    break;
  default:
    console.log("Other status");
}

// ternary (concise conditional)
const message = statusCode === 200 ? "OK" : "Error";

// short-circuit evaluation (truthy/falsy)
const config = userConfig || defaultConfig;  // use default if falsy
`})}),`
`,n.jsx(e.h3,{children:"Loops"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`const servers = ["web-01", "web-02", "api-01"];

// for...of (iterate values - most common)
for (const server of servers) {
  console.log(\`Checking \${server}...\`);
}

// for...in (iterate keys/properties - use for objects)
const config = { host: "localhost", port: 3000 };
for (const key in config) {
  console.log(\`\${key}: \${config[key]}\`);
}

// for loop (when you need the index)
for (let i = 0; i < servers.length; i++) {
  console.log(\`Server \${i}: \${servers[i]}\`);
}

// forEach (array method)
servers.forEach((server, index) => {
  console.log(\`Server \${index}: \${server}\`);
});

// while loop (when you don't know iteration count)
let attempts = 0;
while (attempts < 3) {
  attempts++;
  console.log(\`Attempt \${attempts}\`);
}
`})}),`
`,n.jsx(e.h2,{children:"Objects and Arrays"}),`
`,n.jsx(e.h3,{children:"Objects"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// Object literal
const server = {
  host: "localhost",
  port: 3000,
  isRunning: true,
  // Method shorthand
  start() {
    console.log("Server started");
  },
  // Computed property names
  ["env-" + "prod"]: "production"
};

// Accessing properties
console.log(server.host);        // dot notation
console.log(server["host"]);     // bracket notation
console.log(server["env-prod"]);  // computed keys need bracket

// Destructuring (very common in backend code)
const { host, port, isRunning: running } = server;
console.log(host, port, running); // localhost, 3000, true

// Spread operator (shallow copy)
const serverCopy = { ...server, port: 8080 };
`})}),`
`,n.jsx(e.h3,{children:"Arrays"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`const users = ["Alice", "Bob", "Charlie"];

// Common array methods (essential for backend)
const activeUsers = users.filter(user => user !== "Bob");
const upperUsers = users.map(user => user.toUpperCase());
const hasAdmin = users.some(user => user === "Admin");
const allValid = users.every(user => user.length > 0);
const found = users.find(user => user === "Alice");

// Spread operator
const allUsers = [...users, "Dave", "Eve"];

// Destructuring
const [first, second, ...rest] = users;
console.log(first, second, rest); // Alice Bob ["Charlie"]
`})}),`
`,n.jsx(e.h2,{children:"Template Literals"}),`
`,n.jsx(e.p,{children:"Template literals (backtick strings) are extensively used in backend for building URLs, queries, and log messages:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`const host = "localhost";
const port = 3000;
const protocol = "http";

// String interpolation
const url = \`\${protocol}://\${host}:\${port}/api/users\`;
console.log(url); // http://localhost:3000/api/users

// Multi-line strings
const sql = \`
  SELECT id, name, email
  FROM users
  WHERE status = 'active'
\`;

// Tagged templates (used by some libraries like sql-template-strings)
function sql(strings, ...values) {
  return strings.reduce((result, str, i) => {
    return result + str + (values[i] !== undefined ? values[i] : "");
  }, "");
}
`})}),`
`,n.jsx(e.h2,{children:"Error Handling Basics"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-javascript",children:`// try...catch (essential for backend)
try {
  const config = JSON.parse(process.env.CONFIG);
  if (!config.database) {
    throw new Error("Database config missing");
  }
} catch (error) {
  console.error("Configuration error:", error.message);
  process.exit(1);
} finally {
  console.log("Cleanup complete");
}

// Creating custom errors
class DatabaseError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "DatabaseError";
    this.code = code;
  }
}

throw new DatabaseError("Connection failed", "DB_CONN_ERR");
`})}),`
`,n.jsx(e.h2,{children:"Summary"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Use ",n.jsx(e.code,{children:"const"})," by default, ",n.jsx(e.code,{children:"let"})," only when reassignment is needed"]}),`
`,n.jsx(e.li,{children:"JavaScript is dynamically typed — be careful with implicit coercion"}),`
`,n.jsxs(e.li,{children:["Arrow functions ",n.jsx(e.code,{children:"() => {}"})," are the standard for modern JavaScript"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Closures"})," are fundamental — functions remember their parent scope"]}),`
`,n.jsx(e.li,{children:"Destructuring and spread operator make working with objects/arrays concise"}),`
`,n.jsx(e.li,{children:"Template literals are essential for building strings in backend code"}),`
`,n.jsxs(e.li,{children:["Always wrap risky code in ",n.jsx(e.code,{children:"try...catch"})," blocks"]}),`
`]})]})}function i(s={}){const{wrapper:e}={...o(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(r,{...s})}):r(s)}export{i as default};
