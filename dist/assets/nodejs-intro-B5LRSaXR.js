import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(s){const n={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Introduction to Node.js"
description: "Runtime, event loop, and built-in modules"
phase: "phase-3"
order: 1
estimatedReadTime: 12
difficulty: "beginner"
tags: ["nodejs", "runtime"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand what Node.js is and why it matters"}),`
`,e.jsx(n.li,{children:"Learn about the event loop and non-blocking I/O"}),`
`,e.jsx(n.li,{children:"Use built-in modules (fs, path, http)"}),`
`,e.jsx(n.li,{children:"Understand npm and package.json"}),`
`,e.jsx(n.li,{children:"Run Node.js scripts"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"What is Node.js?"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Node.js"})," is a JavaScript runtime built on Chrome's V8 engine. It allows you to run JavaScript ",e.jsx(n.strong,{children:"outside the browser"})," — on servers, in CLIs, and in desktop apps."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`Browser JavaScript        vs        Node.js JavaScript
┌─────────────────┐                  ┌─────────────────┐
│ DOM, window    │                  │ fs, path, http  │
│ fetch, alert    │                  │ process, Buffer  │
│ document.querySelector│                  │ No DOM at all!  │
└─────────────────┘                  └─────────────────┘
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key Insight"}),": Node.js uses the same JavaScript engine as Chrome, but provides different APIs. No DOM, no ",e.jsx(n.code,{children:"window"})," — instead you get file system access, networking, and more."]}),`
`]}),`
`,e.jsx(n.h2,{children:"The Event Loop"}),`
`,e.jsxs(n.p,{children:["Node.js is ",e.jsx(n.strong,{children:"single-threaded"})," but handles concurrency via the ",e.jsx(n.strong,{children:"event loop"}),". This is what makes it efficient for I/O-heavy workloads."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`console.log("1. Start");

setTimeout(() => {
  console.log("3. Timeout (macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("2. Promise (microtask)");
});

console.log("4. End");

// Output: 1. Start → 4. End → 2. Promise → 3. Timeout
`})}),`
`,e.jsx(n.h3,{children:"Event Loop Priority"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Priority"}),e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Examples"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1 (highest)"}),e.jsx(n.td,{children:"Microtasks"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"Promise.then"}),", ",e.jsx(n.code,{children:"process.nextTick"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"2"}),e.jsx(n.td,{children:"Macrotasks"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"setTimeout"}),", ",e.jsx(n.code,{children:"setInterval"}),", I/O callbacks"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"3 (lowest)"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"setImmediate"})}),e.jsx(n.td,{children:"Node.js specific"})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Why it matters"}),": Promises execute before ",e.jsx(n.code,{children:"setTimeout(..., 0)"})," — even though the timeout is 0ms!"]}),`
`]}),`
`,e.jsx(n.h2,{children:"Built-in Modules"}),`
`,e.jsx(n.p,{children:"Node.js ships with dozens of built-in modules. Here are the essential ones:"}),`
`,e.jsx(n.h3,{children:"fs (File System)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import { readFile, writeFile } from "fs";

// Asynchronous (non-blocking)
readFile("data.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Promisified version (recommended)
import { readFile } from "fs/promises";

try {
  const data = await readFile("data.txt", "utf8");
  console.log(data);
} catch (err) {
  console.error("Failed to read file:", err.message);
}
`})}),`
`,e.jsx(n.h3,{children:"path (Path Handling)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import path from "path";

const fullPath = path.join(__dirname, "data", "file.txt");
// → /app/data/file.txt (on Linux/Mac)
// → C:\\app\\data\\file.txt (on Windows)

const ext = path.extname("image.png"); // ".png"
const name = path.basename("image.png"); // "image.png"
`})}),`
`,e.jsx(n.h3,{children:"http (HTTP Server)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import http from "http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node.js!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
`})}),`
`,e.jsx(n.h2,{children:"npm & package.json"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"npm"})," (Node Package Manager) comes with Node.js. It's how you install third-party packages."]}),`
`,e.jsx(n.h3,{children:"package.json Basics"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-json",children:`{
  "name": "my-backend-app",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "jest": "^29.7.0"
  }
}
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Script"}),e.jsx(n.th,{children:"Command"}),e.jsx(n.th,{children:"Purpose"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"npm start"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"node index.js"})}),e.jsx(n.td,{children:"Run the app"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"npm run dev"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"node --watch index.js"})}),e.jsx(n.td,{children:"Dev mode with auto-reload"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"npm install"})}),e.jsx(n.td,{children:"Install all dependencies"}),e.jsx(n.td,{})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"npm install express"})}),e.jsx(n.td,{children:"Add a package"}),e.jsx(n.td,{})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Tip"}),": Use ",e.jsx(n.code,{children:"node --watch"})," (Node 18+) for auto-reload during development — no need for nodemon!"]}),`
`]}),`
`,e.jsx(n.h2,{children:"Running Node.js Scripts"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Run a file
node index.js

# Run with watch mode (auto-restart on changes)
node --watch index.js

# Check Node.js version
node --version

# Run with environment variable
PORT=3000 node index.js
`})}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Node.js"})," = JavaScript runtime for servers (built on V8)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Event loop"})," enables single-threaded concurrency"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Built-in modules"}),": ",e.jsx(n.code,{children:"fs"}),", ",e.jsx(n.code,{children:"path"}),", ",e.jsx(n.code,{children:"http"}),", ",e.jsx(n.code,{children:"process"}),", etc."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"npm"})," manages third-party packages via ",e.jsx(n.code,{children:"package.json"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Async by default"}),": Use ",e.jsx(n.code,{children:"await"}),", Promises, or callbacks for I/O operations"]}),`
`]})]})}function o(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}export{o as default};
