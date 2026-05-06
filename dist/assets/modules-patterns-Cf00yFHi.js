import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function s(r){const n={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Modules & Design Patterns"
description: "ES Modules, CommonJS, and backend patterns"
phase: "phase-2"
order: 3
estimatedReadTime: 12
difficulty: "intermediate"
tags: ["javascript", "patterns"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand ES Modules vs CommonJS"}),`
`,e.jsx(n.li,{children:"Use import/export effectively"}),`
`,e.jsx(n.li,{children:"Apply backend JavaScript patterns"}),`
`,e.jsx(n.li,{children:"Understand dependency management"}),`
`,e.jsx(n.li,{children:"Use path aliases and barrel files"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"JavaScript Modules"}),`
`,e.jsxs(n.p,{children:["Backend JavaScript relies heavily on modules. Before Node.js 14, ",e.jsx(n.strong,{children:"CommonJS"})," (",e.jsx(n.code,{children:"require/module.exports"}),") was the standard. Modern Node.js uses ",e.jsx(n.strong,{children:"ES Modules"})," (",e.jsx(n.code,{children:"import/export"}),")."]}),`
`,e.jsx(n.h3,{children:"CommonJS (Legacy)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Old way (CommonJS)
const express = require("express");
const { readFile } = require("fs");

function handler(req, res) {
  // ...
}

module.exports = { handler };
`})}),`
`,e.jsx(n.h3,{children:"ES Modules (Modern, Recommended)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// New way (ES Modules)
import express from "express";
import { readFile } from "fs";
import { database } from "./config/database.mjs";

export function handler(req, res) {
  // ...
}

export default { handler };
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Note:"})," To use ES modules in Node.js, either rename files to ",e.jsx(n.code,{children:".mjs"})," or add ",e.jsx(n.code,{children:'"type": "module"'})," to ",e.jsx(n.code,{children:"package.json"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Module Patterns for Backend"}),`
`,e.jsx(n.h3,{children:"Barrel Files (Index Pattern)"}),`
`,e.jsx(n.p,{children:"A barrel file re-exports everything from a directory:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// src/routes/index.js
export { default as authRoutes } from "./auth.routes.mjs";
export { default as userRoutes } from "./user.routes.mjs";
export { default as postRoutes } from "./post.routes.mjs";

// Usage elsewhere
import { authRoutes, userRoutes, postRoutes } from "../routes/index.mjs";
`})}),`
`,e.jsx(n.h3,{children:"Path Aliases"}),`
`,e.jsx(n.p,{children:"Instead of relative paths:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Hard to follow
import { db } from "../../../config/database.mjs";
import { logger } from "../../../lib/logger.mjs";

// ✅ With path aliases (in package.json or tsconfig)
import { db } from "@/config/database.mjs";
import { logger } from "@/lib/logger.mjs";
`})}),`
`,e.jsx(n.h3,{children:"Singleton Pattern (Backend Use Case)"}),`
`,e.jsx(n.p,{children:"Database connections should be singletons:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// src/lib/database.mjs
let connection = null;

export async function getConnection() {
  if (!connection) {
    connection = await createDatabaseConnection();
  }
  return connection;
}
`})}),`
`,e.jsx(n.h2,{children:"Backend Design Patterns"}),`
`,e.jsx(n.h3,{children:"Middleware Pattern"}),`
`,e.jsx(n.p,{children:"Express middlewares are a classic pattern:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Middleware: functions that process requests in order
function authMiddleware(req, res, next) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  req.user = verifyToken(token);
  next(); // Pass control to next middleware
}

app.use(authMiddleware);
`})}),`
`,e.jsx(n.h3,{children:"Repository Pattern"}),`
`,e.jsx(n.p,{children:"Separate data access logic:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// repository/user.repository.mjs
export class UserRepository {
  async findById(id) {
    return db.query("SELECT * FROM users WHERE id = $1", [id]);
  }

  async create(userData) {
    return db.query("INSERT INTO users ...");
  }
}

// In your route handler
const userRepo = new UserRepository();
const user = await userRepo.findById(req.params.id);
`})}),`
`,e.jsx(n.h3,{children:"Factory Pattern"}),`
`,e.jsx(n.p,{children:"Create objects without specifying exact class:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`export function createTransport(type) {
  switch (type) {
    case "email":
      return new EmailTransport();
    case "sms":
      return new SMSTransport();
    default:
      throw new Error(\`Unknown transport: \${type}\`);
  }
}

const transport = createTransport("email");
await transport.send({ to: "user@example.com", message: "..." });
`})}),`
`,e.jsx(n.h2,{children:"Error Handling Patterns"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Centralized error handling middleware
function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (err instanceof ValidationError) {
    return res.status(400).json({ error: err.message });
  }

  if (err instanceof AuthenticationError) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  res.status(500).json({ error: "Internal server error" });
}

app.use(errorHandler);
`})}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"ES Modules"})," (",e.jsx(n.code,{children:"import/export"}),") are the modern standard for Node.js backends"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"CommonJS"})," (",e.jsx(n.code,{children:"require/module.exports"}),") is legacy but still widely used"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Barrel files"})," simplify imports from directories"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Backend patterns"})," like Middleware, Repository, and Factory help organize large codebases"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Path aliases"})," (",e.jsx(n.code,{children:"@/"}),") make imports cleaner in large projects"]}),`
`]})]})}function i(r={}){const{wrapper:n}={...t(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(s,{...r})}):s(r)}export{i as default};
