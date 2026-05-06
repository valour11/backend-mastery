import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(s){const n={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Authentication Fundamentals"
description: "Sessions, tokens, and auth strategies"
phase: "phase-5"
order: 1
estimatedReadTime: 14
difficulty: "intermediate"
tags: ["auth", "security"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand authentication vs authorization"}),`
`,e.jsx(n.li,{children:"Learn session-based authentication"}),`
`,e.jsx(n.li,{children:"Learn token-based authentication"}),`
`,e.jsx(n.li,{children:"Know when to use which approach"}),`
`,e.jsx(n.li,{children:"Set up basic session auth"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Authentication vs Authorization"}),`
`,e.jsx(n.p,{children:"People often confuse these two — they're different:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Concept"}),e.jsx(n.th,{children:"Question"}),e.jsx(n.th,{children:"Example"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Authentication"})}),e.jsx(n.td,{children:"Who are you?"}),e.jsx(n.td,{children:"Login with email/password"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Authorization"})}),e.jsx(n.td,{children:"What can you do?"}),e.jsx(n.td,{children:"Admin can delete users"})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Remember"}),": ",e.jsx(n.strong,{children:"Authn"})," = identity, ",e.jsx(n.strong,{children:"Authz"})," = permissions."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Session-Based Authentication"}),`
`,e.jsxs(n.p,{children:["Traditional approach — the server ",e.jsx(n.strong,{children:"remembers"})," the user."]}),`
`,e.jsx(n.h3,{children:"How it works:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`┌─────────┐   1. Login request      ┌─────────┐
│ Browser  │ ──── POST /login ───▶│ Server  │
│          │◀─── Set-Cookie: session─│         │
│          │    (session stored on server)│         │
└─────────┘                         └─────────┘
    2. Subsequent requests:
┌─────────┐   Cookie: session=abc123  ┌─────────┐
│ Browser  │ ──── GET /profile ────▶│ Server  │
│          │◀─── JSON response ────│         │
└─────────┘                         └─────────┘
`})}),`
`,e.jsx(n.h3,{children:"Implementation with express-session:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import session from "express-session";

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: process.env.NODE_ENV === "production" }
}));

// Login route
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUserByEmail(email);
  
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  
  req.session.userId = user.id;  // Store in session
  res.json({ message: "Logged in" });
});

// Protected route
app.get("/profile", (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const user = await db.findUserById(req.session.userId);
  res.json(user);
});
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Downside"}),": Sessions are stored in server memory by default — hard to scale across multiple servers."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Token-Based Authentication"}),`
`,e.jsxs(n.p,{children:["Modern approach — the client ",e.jsx(n.strong,{children:"proves"})," its identity with each request."]}),`
`,e.jsx(n.h3,{children:"How it works:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`┌─────────┐   1. Login → receive token ┌─────────┐
│ Browser  │ ──── POST /login ───▶│ Server  │
│          │◀─── { token: "abc.xyz.123" }──│         │
└─────────┘                         └─────────┘
    2. Subsequent requests:
┌─────────┐   Authorization: Bearer abc.xyz.123 ┌─────────┐
│ Browser  │ ──── GET /profile ────▶│ Server  │
│          │◀─── JSON response ────│         │
└─────────┘                         └─────────┘
`})}),`
`,e.jsx(n.h3,{children:"Simple token implementation:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import crypto from "crypto";

function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUserByEmail(email);
  
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  
  const token = generateToken();
  await db.storeToken(token, user.id);  // Store token
  
  res.json({ token });  // Send to client
});

// Middleware to verify
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  
  const token = authHeader.slice(7);
  const userId = await db.findUserByToken(token);
  
  if (!userId) {
    return res.status(401).json({ error: "Invalid token" });
  }
  
  req.userId = userId;
  next();
}
`})}),`
`,e.jsx(n.h2,{children:"Sessions vs Tokens"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Aspect"}),e.jsx(n.th,{children:"Sessions"}),e.jsx(n.th,{children:"Tokens (JWT)"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Storage"})}),e.jsx(n.td,{children:"Server-side"}),e.jsx(n.td,{children:"Client-side"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Scalability"})}),e.jsx(n.td,{children:"Harder (server state)"}),e.jsx(n.td,{children:"Easier (stateless)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Mobile-friendly"})}),e.jsx(n.td,{children:"❌ No (cookies)"}),e.jsx(n.td,{children:"✓ Yes"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Expiration"})}),e.jsx(n.td,{children:"Server-controlled"}),e.jsx(n.td,{children:"Embedded in token"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Revocation"})}),e.jsx(n.td,{children:"Easy (delete session)"}),e.jsx(n.td,{children:"Harder (until expiry)"})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Rule of Thumb"}),": Use ",e.jsx(n.strong,{children:"sessions"})," for traditional web apps, ",e.jsx(n.strong,{children:"tokens"})," for APIs and mobile apps."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Basic Password Security"}),`
`,e.jsx(n.h3,{children:"Never store plain passwords!"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import bcrypt from "bcrypt";

// Hash password on registration
app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);  // 10 = salt rounds
  
  const user = await db.createUser({ email, passwordHash });
  res.status(201).json({ id: user.id, email: user.email });
});

// Verify password on login
const valid = await bcrypt.compare(password, user.passwordHash);
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Cost Factor"}),e.jsx(n.th,{children:"Time to hash"}),e.jsx(n.th,{children:"Use for"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"8"}),e.jsx(n.td,{children:"~40ms"}),e.jsx(n.td,{children:"Development only"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"10"}),e.jsx(n.td,{children:"~70ms"}),e.jsx(n.td,{children:"Production (balanced)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"12"}),e.jsx(n.td,{children:"~250ms"}),e.jsx(n.td,{children:"High security"})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Warning"}),": Higher cost = more secure but slower login. Don't use >12 unless you have a very specific reason."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Authentication"})," = who are you, ",e.jsx(n.strong,{children:"Authorization"})," = what can you do"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Sessions"})," = server remembers user (cookies), harder to scale"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Tokens"})," = client proves identity each time, better for APIs"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Never store plain passwords"})," — always hash with bcrypt (cost 10-12)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"HTTPS required"})," for all authentication flows"]}),`
`]})]})}function d(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}export{d as default};
