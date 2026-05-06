import{j as e}from"./index-D3zHALln.js";import{u as d}from"./index-D4SotiqN.js";function n(r){const s={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(s.hr,{}),`
`,e.jsx(s.p,{children:`title: "Express.js Fundamentals"
description: "Routing, middleware, and request handling"
phase: "phase-3"
order: 2
estimatedReadTime: 15
difficulty: "beginner"
tags: ["express", "routing"]
objectives:`}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Set up an Express.js server"}),`
`,e.jsx(s.li,{children:"Create routes (GET, POST, PUT, DELETE)"}),`
`,e.jsx(s.li,{children:"Understand middleware and next()"}),`
`,e.jsx(s.li,{children:"Use request and response objects"}),`
`,e.jsx(s.li,{children:"Serve static files"}),`
`]}),`
`,e.jsx(s.hr,{}),`
`,e.jsx(s.h2,{children:"What is Express.js?"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Express.js"})," is the most popular web framework for Node.js. It provides a thin layer of fundamental web application features without obscuring Node.js features."]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Did you know?"}),` Express powers millions of web applications and APIs. It's the "standard library" of Node.js web development.`]}),`
`]}),`
`,e.jsx(s.h2,{children:"Setting Up Express"}),`
`,e.jsx(s.h3,{children:"Installation"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`npm install express
`})}),`
`,e.jsx(s.h3,{children:"Basic Server"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`import express from "express";
const app = express();

// Route handler
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
`})}),`
`,e.jsx(s.h2,{children:"Routing"}),`
`,e.jsx(s.p,{children:"Routing defines how your app responds to HTTP requests at different URLs."}),`
`,e.jsx(s.h3,{children:"HTTP Method Routes"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// GET - retrieve data
app.get("/api/users", (req, res) => {
  res.json([{ id: 1, name: "Alice" }]);
});

// POST - create data
app.post("/api/users", (req, res) => {
  const user = req.body;
  res.status(201).json({ id: 2, ...user });
});

// PUT - replace data
app.put("/api/users/:id", (req, res) => {
  const { id } = req.params;
  res.json({ id, ...req.body });
});

// DELETE - remove data
app.delete("/api/users/:id", (req, res) => {
  res.status(204).send();
});
`})}),`
`,e.jsx(s.h3,{children:"Route Parameters"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// :id is a route parameter
app.get("/api/users/:id", (req, res) => {
  const { id } = req.params;
  // Fetch user with this ID...
  res.json({ id, name: "Alice" });
});

// Multiple parameters
app.get("/api/orgs/:orgId/members/:userId", (req, res) => {
  const { orgId, userId } = req.params;
  res.json({ orgId, userId });
});
`})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Pattern"}),e.jsx(s.th,{children:"Example URL"}),e.jsx(s.th,{children:e.jsx(s.code,{children:"req.params"})})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"/users/:id"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"/users/123"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:'{ id: "123" }'})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"/posts/:year/:month"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"/posts/2024/05"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:'{ year: "2024", month: "05" }'})})]})]})]}),`
`,e.jsx(s.h2,{children:"Middleware"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Middleware"})," functions are functions that have access to the request (",e.jsx(s.code,{children:"req"}),"), response (",e.jsx(s.code,{children:"res"}),"), and the ",e.jsx(s.code,{children:"next()"})," function. They can:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Execute code"}),`
`,e.jsx(s.li,{children:"Modify req/res objects"}),`
`,e.jsx(s.li,{children:"End the request-response cycle"}),`
`,e.jsx(s.li,{children:"Call the next middleware"}),`
`]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// Custom middleware
function logger(req, res, next) {
  console.log(\`\${new Date().toISOString()} \${req.method} \${req.url}\`);
  next(); // IMPORTANT: call next() or request hangs!
}

app.use(logger);
`})}),`
`,e.jsx(s.h3,{children:"Built-in Middleware"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static("public"));
`})}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Common Mistake"}),": Forgetting to call ",e.jsx(s.code,{children:"next()"})," in middleware — the request will hang forever!"]}),`
`]}),`
`,e.jsx(s.h2,{children:"Request & Response Objects"}),`
`,e.jsxs(s.h3,{children:["Request (",e.jsx(s.code,{children:"req"}),") Properties"]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Property"}),e.jsx(s.th,{children:"Type"}),e.jsx(s.th,{children:"Description"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"req.body"})}),e.jsx(s.td,{children:"any"}),e.jsxs(s.td,{children:["Parsed request body (with ",e.jsx(s.code,{children:"express.json()"}),")"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"req.params"})}),e.jsx(s.td,{children:"object"}),e.jsx(s.td,{children:"Route parameters"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"req.query"})}),e.jsx(s.td,{children:"object"}),e.jsx(s.td,{children:"Query string parameters"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"req.headers"})}),e.jsx(s.td,{children:"object"}),e.jsx(s.td,{children:"Request headers"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"req.method"})}),e.jsx(s.td,{children:"string"}),e.jsx(s.td,{children:"HTTP method"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"req.url"})}),e.jsx(s.td,{children:"string"}),e.jsx(s.td,{children:"Request URL"})]})]})]}),`
`,e.jsxs(s.h3,{children:["Response (",e.jsx(s.code,{children:"res"}),") Methods"]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Method"}),e.jsx(s.th,{children:"Purpose"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"res.send()"})}),e.jsx(s.td,{children:"Send plain text/html"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"res.json()"})}),e.jsx(s.td,{children:"Send JSON response"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"res.status()"})}),e.jsx(s.td,{children:"Set HTTP status code"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"res.redirect()"})}),e.jsx(s.td,{children:"Redirect to another URL"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"res.sendFile()"})}),e.jsx(s.td,{children:"Send a file"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"res.render()"})}),e.jsx(s.td,{children:"Render a template"})]})]})]}),`
`,e.jsx(s.h2,{children:"Error Handling"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// Error-handling middleware (4 parameters!)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: process.env.NODE_ENV === "production"
      ? "Internal server error"
      : err.message,
  });
});
`})}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Note"}),": Error-handling middleware must have ",e.jsx(s.strong,{children:"4 parameters"})," (",e.jsx(s.code,{children:"err, req, res, next"}),"). Express detects it by the parameter count."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Summary"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Express.js"})," = minimal web framework for Node.js"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Routes"})," map HTTP methods + URLs to handler functions"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Middleware"})," processes requests in a pipeline via ",e.jsx(s.code,{children:"next()"})]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:e.jsx(s.code,{children:"req"})})," provides request data (body, params, query)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:e.jsx(s.code,{children:"res"})})," sends the response (json, status, send)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Error middleware"})," needs 4 parameters to be recognized"]}),`
`]})]})}function l(r={}){const{wrapper:s}={...d(),...r.components};return s?e.jsx(s,{...r,children:e.jsx(n,{...r})}):n(r)}export{l as default};
