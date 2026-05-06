import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(s){const n={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "JWT Implementation"
description: "Creating, verifying, and refreshing JWT tokens"
phase: "phase-5"
order: 2
estimatedReadTime: 16
difficulty: "intermediate"
tags: ["jwt", "tokens"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand JWT structure (header/payload/signature)"}),`
`,e.jsx(n.li,{children:"Create JWT tokens"}),`
`,e.jsx(n.li,{children:"Verify JWT tokens"}),`
`,e.jsx(n.li,{children:"Implement refresh token rotation"}),`
`,e.jsx(n.li,{children:"Know JWT security best practices"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"What is JWT?"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"JWT (JSON Web Token)"})," is the standard for token-based auth. It's a self-contained token with 3 parts:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4IERvZSIsImlhdCI6MTUxNjIzOTAyMn0.
SflKxwRJSMeKKF2QT4fWPMeJf36POk6yJV_adQssw5c
└─────────┘ └─────────────────┘ └─────────────────┘
   Header          Payload             Signature
`})}),`
`,e.jsx(n.h3,{children:"JWT Structure:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Part"}),e.jsx(n.th,{children:"Content"}),e.jsx(n.th,{children:"Example"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Header"})}),e.jsx(n.td,{children:"Algorithm & token type"}),e.jsx(n.td,{children:e.jsx(n.code,{children:'{"alg": "HS256", "typ": "JWT"}'})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Payload"})}),e.jsx(n.td,{children:"Data (claims)"}),e.jsx(n.td,{children:e.jsx(n.code,{children:'{"sub": "123", "name": "John", "exp": 1516239022}'})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Signature"})}),e.jsx(n.td,{children:"Verifies integrity"}),e.jsx(n.td,{children:'HMACSHA256(base64url(header) + "." + base64url(payload), secret)'})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key Insight"}),": JWTs are ",e.jsx(n.strong,{children:"signed"}),", not encrypted. Anyone can read the payload — it's base64url-encoded, not encrypted!"]}),`
`]}),`
`,e.jsx(n.h2,{children:"Creating JWTs"}),`
`,e.jsx(n.h3,{children:"Installation & Basic Usage:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm install jsonwebtoken
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;

// Create a token
const token = jwt.sign(
  { userId: user.id, email: user.email },  // Payload
  secret,                                      // Secret key
  { expiresIn: "15m" }                          // Options
);

console.log(token);
// → eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjMiLCJpYXQiOjE2ODMwMDAwMDB9.abc123...
`})}),`
`,e.jsx(n.h3,{children:"Payload Best Practices:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`const token = jwt.sign(
  {
    sub: user.id,           // Standard claim: subject (user ID)
    email: user.email,     // Custom claim
    role: user.role,         // Custom claim
    iat: Math.floor(Date.now() / 1000),  // Standard: issued at
    exp: Math.floor(Date.now() / 1000) + 15 * 60  // Standard: expires in 15min
  },
  secret
);
`})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Standard Claim"}),e.jsx(n.th,{children:"Meaning"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"sub"})}),e.jsx(n.td,{children:"Subject (usually user ID)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"iat"})}),e.jsx(n.td,{children:"Issued at (timestamp)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"exp"})}),e.jsx(n.td,{children:"Expiration (timestamp)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"nbf"})}),e.jsx(n.td,{children:"Not before (timestamp)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"iss"})}),e.jsx(n.td,{children:"Issuer"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"aud"})}),e.jsx(n.td,{children:"Audience"})]})]})]}),`
`,e.jsx(n.h2,{children:"Verifying JWTs"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Middleware to verify JWT
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  
  const token = authHeader.slice(7);  // Remove "Bearer "
  
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.sub;  // Attach user ID to request
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired" });
    }
    return res.status(401).json({ error: "Invalid token" });
  }
}

// Usage
app.get("/profile", authMiddleware, (req, res) => {
  const user = await db.findUserById(req.userId);
  res.json(user);
});
`})}),`
`,e.jsx(n.h2,{children:"Refresh Token Pattern"}),`
`,e.jsx(n.p,{children:"Short-lived access tokens + long-lived refresh tokens:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Login: return both tokens
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUserByEmail(email);
  
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  
  const accessToken = jwt.sign({ sub: user.id }, secret, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ sub: user.id }, secret, { expiresIn: "7d" });
  
  // Store refresh token in DB (for revocation)
  await db.storeRefreshToken(user.id, refreshToken);
  
  res.json({ accessToken, refreshToken });
});

// Refresh endpoint
app.post("/refresh", async (req, res) => {
  const { refreshToken } = req.body;
  
  try {
    const payload = jwt.verify(refreshToken, secret);
    const stored = await db.findRefreshToken(refreshToken);
    
    if (!stored) {
      return res.status(401).json({ error: "Invalid refresh token" });
    }
    
    // Rotate: old refresh token is invalidated
    await db.deleteRefreshToken(refreshToken);
    
    const newAccessToken = jwt.sign({ sub: payload.sub }, secret, { expiresIn: "15m" });
    const newRefreshToken = jwt.sign({ sub: payload.sub }, secret, { expiresIn: "7d" });
    
    await db.storeRefreshToken(payload.sub, newRefreshToken);
    
    res.json({ accessToken: newAccessToken, refreshToken: newRefreshToken });
  } catch (err) {
    return res.status(401).json({ error: "Invalid refresh token" });
  }
});
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Security Tip"}),": Refresh token rotation (issue new refresh token on each use) helps detect token theft!"]}),`
`]}),`
`,e.jsx(n.h2,{children:"JWT Security Best Practices"}),`
`,e.jsx(n.h3,{children:"✅ DO:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Store secret in environment variables (",e.jsx(n.code,{children:"process.env.JWT_SECRET"}),")"]}),`
`,e.jsx(n.li,{children:"Use short expiry times (15min) for access tokens"}),`
`,e.jsxs(n.li,{children:["Include ",e.jsx(n.code,{children:"sub"})," (user ID) in payload"]}),`
`,e.jsx(n.li,{children:"Use refresh tokens for long sessions"}),`
`,e.jsx(n.li,{children:"Validate signature on every request"}),`
`]}),`
`,e.jsx(n.h3,{children:"❌ DON'T:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Store sensitive data in payload (emails, passwords — it's readable!)"}),`
`,e.jsxs(n.li,{children:["Use weak secrets (",e.jsx(n.code,{children:'"secret"'})," — easily guessed)"]}),`
`,e.jsxs(n.li,{children:["Disable expiration (",e.jsx(n.code,{children:"expiresIn: undefined"}),")"]}),`
`,e.jsx(n.li,{children:"Log tokens (they can be replayed)"}),`
`,e.jsx(n.li,{children:"Accept tokens after user logs out (without blacklisting)"}),`
`]}),`
`,e.jsx(n.h3,{children:"Algorithm Confusion Attack:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Vulnerable: attacker can change algorithm
const payload = jwt.verify(token, secret);
// If token header says {"alg": "none"}, signature is skipped!

// ✅ Safe: specify allowed algorithms
const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
`})}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"JWT"})," = 3 parts (header.payload.signature), base64url-encoded"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Access tokens"})," = short-lived (15min), ",e.jsx(n.strong,{children:"refresh tokens"})," = long-lived (7days)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Verify"})," with ",e.jsx(n.code,{children:'jwt.verify(token, secret, { algorithms: ["HS256"] })'})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Never store secrets"})," in code — use environment variables"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"JWT payload is readable"})," by anyone — don't put secrets in it!"]}),`
`]})]})}function a(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}export{a as default};
